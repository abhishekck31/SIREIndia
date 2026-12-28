from datetime import date

from django.contrib.auth import authenticate, login, logout, update_session_auth_hash
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db.models import Count, Q
from django.http import FileResponse, HttpResponse, JsonResponse
from django.middleware.csrf import get_token
from django.utils import timezone
from django.views.decorators.http import require_GET, require_POST

from . import payment_details, present, rules, screenshots, services, throttle
from .http import ApiError, read_json, signed_in, text
from .models import Account, Event, Instalment, Payout, Plan, PlanKind, PlanRequest, Proof

customer_only = signed_in(Account.CUSTOMER)
admin_only = signed_in(Account.ADMIN)

DONE = {"ok": True}


def ok(data: dict = DONE) -> JsonResponse:
    return JsonResponse(data)


def optional_date(data: dict, name: str) -> date | None:
    value = data.get(name)
    if not value:
        return None
    try:
        return date.fromisoformat(value)
    except (TypeError, ValueError):
        raise ApiError("Please check the date.", field=name) from None


def full_plans():
    return Plan.objects.order_by("pk").prefetch_related("instalments__proofs", "payouts")


# --- Everyone -------------------------------------------------------------------------------


@require_GET
def me(request):
    get_token(request)  # Sets the cookie that every later POST needs.
    user = request.user
    if not user.is_authenticated:
        return ok({"user": None})
    return ok({"user": {**present.person(user), "role": user.role, "mustChangePassword": user.must_change_password}})


@require_POST
def log_in(request):
    data = read_json(request)
    role = Account.ADMIN if data.get("role") == Account.ADMIN else Account.CUSTOMER
    login_id = text(data, "id", "The ID", 40)
    login_id = login_id.lower() if role == Account.ADMIN else login_id.upper()
    password = data.get("password")
    if not isinstance(password, str) or not password or len(password) > 200:
        raise ApiError("The password is needed.", field="password")

    from_here, anywhere = f"login:{login_id}:{throttle.address(request)}", f"login:{login_id}"
    throttle.check(from_here, limit=5, minutes=15)
    throttle.check(anywhere, limit=30, minutes=60)
    user = authenticate(request, login_id=login_id, password=password)
    if user is None or user.role != role:
        throttle.count(from_here, anywhere)
        raise ApiError("That ID and password don't match. Please check and try again.")
    throttle.forget(from_here)
    login(request, user)
    return ok({"mustChangePassword": user.must_change_password})


@require_POST
def log_out(request):
    logout(request)
    return ok()


@require_POST
def change_password(request):
    user = request.user
    if not user.is_authenticated:
        raise ApiError("Please log in.", 401)
    data = read_json(request)
    current, new = data.get("current"), data.get("new")
    key = f"password:{user.login_id}"
    throttle.check(key, limit=5, minutes=15)
    if not isinstance(current, str) or not user.check_password(current):
        throttle.count(key)
        raise ApiError("The current password isn't right.", field="current")
    if not isinstance(new, str) or len(new) > 200 or new == current:
        raise ApiError("Please choose a new password.", field="new")
    try:
        validate_password(new, user)
    except ValidationError as problem:
        raise ApiError(" ".join(problem.messages), field="new") from None
    user.set_password(new)
    user.must_change_password = False
    user.save(update_fields=["password", "must_change_password"])
    update_session_auth_hash(request, user)
    services.record(user, user if user.role == Account.CUSTOMER else None, "Changed their own password")
    return ok()


@require_POST
def request_account(request):
    data = read_json(request)
    if data.get("website"):
        return ok()  # A hidden box that only a spam program fills in.
    kind = data.get("plan")
    amount = services.clean_amount(kind, data.get("amount"))
    name = text(data, "name", "Your name", 80)
    mobile = services.clean_mobile(text(data, "mobile", "Your mobile number", 20))
    key = f"request:{throttle.address(request)}"
    throttle.check(key, limit=10, minutes=60)
    throttle.check(f"request:{mobile}", limit=5, minutes=60)
    services.request_plan(kind, amount, name, mobile)
    throttle.count(key, f"request:{mobile}")
    return ok()


def proof_image(request, proof_id: int):
    """The screenshot, for the customer who sent it and for admins. No one else, link or not."""
    user = request.user
    if not user.is_authenticated or user.must_change_password:
        raise ApiError("Please log in.", 401)
    proofs = Proof.objects.filter(pk=proof_id)
    if user.role != Account.ADMIN:
        proofs = proofs.filter(instalment__plan__account=user)
    item = proofs.first()
    if item is None or not screenshots.path(item.image).is_file():
        raise ApiError("Not found.", 404)
    response = FileResponse(screenshots.path(item.image).open("rb"), content_type="image/jpeg")
    response["Content-Security-Policy"] = "default-src 'none'"
    return response


# --- Customer --------------------------------------------------------------------------------


@require_GET
@customer_only
def dashboard(request):
    user = request.user
    waiting = PlanRequest.objects.filter(account=user, status=PlanRequest.NEW)
    return ok({
        "today": rules.today(),
        "customer": present.person(user),
        "plans": [present.plan(p) for p in full_plans().filter(account=user)],
        "bank": present.bank(user, full=False),
        "waitingRequests": [{"id": r.pk, "kind": r.kind, "amount": r.amount} for r in waiting],
    })


@customer_only
def pay(request, instalment_id: int):
    """GET: where to send the money. POST: the screenshot and transaction ID."""
    user = request.user
    item = Instalment.objects.select_related("plan").filter(pk=instalment_id, plan__account=user).first()
    if item is None:
        raise ApiError("Not found.", 404)
    if not services.can_pay(item, list(item.plan.instalments.all())):
        raise ApiError("This payment was already sent, or isn't due yet.", 409)
    if request.method == "POST":
        services.send_proof(user, item, request.POST.get("transactionId", ""), request.FILES.get("screenshot"))
        return ok()
    if request.method != "GET":
        return HttpResponse(status=405)
    return ok({
        "customer": present.person(user),
        "kind": item.plan.kind,
        "month": item.number,
        "amount": item.amount,
        "dueOn": item.due_on,
        "payTo": payment_details.for_instalment(item, user),
    })


@require_POST
@customer_only
def save_own_bank(request):
    data = read_json(request)
    services.save_bank(request.user, request.user, *bank_fields(data))
    return ok()


def bank_fields(data: dict) -> tuple[str, str, str, str]:
    return (
        text(data, "holder", "The account holder's name", 80),
        text(data, "bankName", "The bank's name", 80),
        text(data, "number", "The account number", 30),
        text(data, "ifsc", "The IFSC code", 20),
    )


@require_POST
@customer_only
def request_another_plan(request):
    data, user = read_json(request), request.user
    amount = services.clean_amount(data.get("plan"), data.get("amount"))
    if PlanRequest.objects.filter(account=user, status=PlanRequest.NEW).count() >= 5:
        raise ApiError("SIRE India is still checking your earlier requests.")
    services.request_plan(data["plan"], amount, user.name, user.mobile, user)
    return ok()


# --- Admin --------------------------------------------------------------------------------------


@require_GET
@admin_only
def admin_requests(request):
    waiting = list(PlanRequest.objects.filter(status=PlanRequest.NEW).select_related("account").order_by("pk"))
    same_mobile: dict[str, list[dict]] = {}
    for account in Account.objects.filter(role=Account.CUSTOMER, mobile__in={r.mobile for r in waiting}):
        same_mobile.setdefault(account.mobile, []).append(present.person(account))
    return ok({
        "firstDue": rules.default_first_due(rules.today()),
        "requests": [
            {
                "id": r.pk,
                "name": r.name,
                "mobile": r.mobile,
                "kind": r.kind,
                "amount": r.amount,
                "sentAt": timezone.localtime(r.created_at),
                "customer": present.person(r.account) if r.account else None,
                "sameMobile": [] if r.account else same_mobile.get(r.mobile, []),
            }
            for r in waiting
        ],
    })


@require_POST
@admin_only
def approve_request(request, request_id: int):
    data = read_json(request)
    existing = text(data, "existingId", "The User ID", 40, required=False)
    account, password = services.approve_request(request.user, request_id, optional_date(data, "firstDue"), existing)
    return ok({"customer": present.person(account), "password": password})


@require_POST
@admin_only
def reject_request(request, request_id: int):
    services.reject_request(request.user, request_id)
    return ok()


def proofs_with_owner():
    return Proof.objects.select_related("instalment__plan__account")


@require_GET
@admin_only
def admin_payments(request):
    recent = proofs_with_owner().exclude(status=Proof.PENDING).order_by("-decided_at")[:20]
    return ok({
        "waiting": [present.proof(p) for p in proofs_with_owner().filter(status=Proof.PENDING).order_by("pk")],
        "recent": [present.proof(p) for p in recent],
    })


@require_GET
@admin_only
def admin_payment(request, proof_id: int):
    item = proofs_with_owner().filter(pk=proof_id).first()
    if item is None:
        raise ApiError("Not found.", 404)
    same_id = (
        proofs_with_owner()
        .filter(transaction_id=item.transaction_id)
        .exclude(pk=item.pk)
        .exclude(status=Proof.REJECTED)
    )
    return ok({
        "payment": present.proof(item),
        "today": rules.today(),
        "alsoUsedFor": [
            {"customer": present.person(p.instalment.plan.account), "kind": p.instalment.plan.kind, "month": p.instalment.number}
            for p in same_id
        ],
    })


@require_POST
@admin_only
def accept_payment(request, proof_id: int):
    services.accept_proof(request.user, proof_id, optional_date(read_json(request), "receivedOn"))
    return ok()


@require_POST
@admin_only
def reject_payment(request, proof_id: int):
    services.reject_proof(request.user, proof_id, text(read_json(request), "reason", "The reason", 200))
    return ok()


@require_POST
@admin_only
def undo_payment(request, proof_id: int):
    services.undo_accept(request.user, proof_id, text(read_json(request), "reason", "The reason", 200))
    return ok()


@require_GET
@admin_only
def admin_customers(request):
    kind = request.GET.get("plan", PlanKind.CARD)
    search = request.GET.get("q", "").strip()[:80]
    plans = full_plans().filter(kind=kind).select_related("account")
    if search:
        digits = search.replace(" ", "")
        plans = plans.filter(
            Q(account__name__icontains=search) | Q(account__login_id__icontains=search) | Q(account__mobile__contains=digits)
        )
    counts = dict(Plan.objects.order_by().values_list("kind").annotate(Count("pk")))
    rows = []
    for item in plans:
        data = present.plan(item)
        row = {"planId": item.pk, "customer": present.person(item.account), "amount": item.amount, "startedOn": item.started_on}
        if item.kind == PlanKind.CARD:
            this_month = [i for i in data["instalments"] if i["dueOn"] <= present.month_end(rules.today())]
            unpaid = [i for i in this_month if i["status"] != Instalment.DONE]
            current = (unpaid or this_month[-1:] or data["instalments"])[0]
            row |= {"month": current["month"], "status": current["status"]}
            row["paid"] = sum(i["status"] == Instalment.DONE for i in data["instalments"])
        else:
            row["status"] = data["instalments"][0]["status"]
            row["paid"] = sum(p["status"] == "paid" for p in data["payouts"])
            row["next"] = next(({"dueOn": p["dueOn"], "amount": p["amount"]} for p in data["payouts"] if p["status"] != "paid"), None)
        row["months"] = len(data["instalments"]) if item.kind == PlanKind.CARD else rules.INCOME_MONTHS
        rows.append(row)
    return ok({"today": rules.today(), "customers": rows, "counts": {k: counts.get(k, 0) for k in PlanKind.values}})


def find_customer(login_id: str) -> Account:
    account = Account.objects.select_related("bank").filter(role=Account.CUSTOMER, login_id=login_id).first()
    if account is None:
        raise ApiError("Not found.", 404)
    return account


@require_GET
@admin_only
def admin_customer(request, login_id: str):
    account = find_customer(login_id)
    events = Event.objects.filter(customer=account).select_related("actor")
    return ok({
        "today": rules.today(),
        "customer": present.person(account),
        "plans": [present.plan(p) for p in full_plans().filter(account=account)],
        "bank": present.bank(account, full=True),
        "history": [
            {"id": e.pk, "at": timezone.localtime(e.at), "by": e.actor.name if e.actor else "", "text": e.text} for e in events
        ],
    })


@require_POST
@admin_only
def save_customer_bank(request, login_id: str):
    services.save_bank(request.user, find_customer(login_id), *bank_fields(read_json(request)))
    return ok()


@require_POST
@admin_only
def reset_customer_password(request, login_id: str):
    account = find_customer(login_id)
    return ok({"customer": present.person(account), "password": services.reset_password(request.user, account)})


@require_GET
@admin_only
def admin_payouts(request):
    """One month's payouts. The current month also lists earlier ones that are still unpaid."""
    today = rules.today()
    try:
        first = date.fromisoformat(f"{request.GET.get('month') or today.strftime('%Y-%m')}-01")
    except ValueError:
        raise ApiError("Please check the month.") from None
    wanted = Q(due_on__range=(first, present.month_end(first)))
    if first == today.replace(day=1):
        wanted |= Q(due_on__lt=first, paid_on__isnull=True)
    items = Payout.objects.filter(wanted).select_related("plan__account__bank").order_by("due_on", "pk")
    return ok({
        "today": today,
        "month": first,
        "payouts": [
            {
                **present.payout(p, is_next=False),
                "customer": present.person(p.plan.account),
                "bank": present.bank(p.plan.account, full=True),
            }
            for p in items
        ],
    })


@require_POST
@admin_only
def payout_paid(request, payout_id: int):
    services.mark_payout_paid(request.user, payout_id, text(read_json(request), "transactionId", "The transaction ID", 60))
    return ok()


@require_POST
@admin_only
def undo_payout(request, payout_id: int):
    services.undo_payout_paid(request.user, payout_id, text(read_json(request), "reason", "The reason", 200))
    return ok()
