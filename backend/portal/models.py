from django.contrib.auth.base_user import AbstractBaseUser, BaseUserManager
from django.db import models


class AccountManager(BaseUserManager):
    def get_by_natural_key(self, login_id):
        return self.get(login_id=login_id)


class Account(AbstractBaseUser):
    """Someone who can log in: a customer, or an admin in the office."""

    CUSTOMER, ADMIN = "customer", "admin"

    login_id = models.CharField(max_length=40, unique=True)
    role = models.CharField(max_length=10, choices=[(CUSTOMER, "Customer"), (ADMIN, "Admin")])
    name = models.CharField(max_length=80)
    mobile = models.CharField(max_length=15, blank=True, db_index=True)
    must_change_password = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    USERNAME_FIELD = "login_id"
    objects = AccountManager()

    def __str__(self):
        return f"{self.login_id} {self.name}"


class BankAccount(models.Model):
    """Where a customer's Monthly Income Plan payouts are sent."""

    account = models.OneToOneField(Account, on_delete=models.PROTECT, related_name="bank")
    holder = models.CharField(max_length=80)
    bank_name = models.CharField(max_length=80)
    number = models.CharField(max_length=20)
    ifsc = models.CharField(max_length=11)
    updated_at = models.DateTimeField(auto_now=True)


class PlanKind(models.TextChoices):
    CARD = "card", "Card Scheme"
    INCOME = "income", "Monthly Income Plan"


class PlanRequest(models.Model):
    """A request for an account, or an existing customer's request for another plan."""

    NEW, APPROVED, REJECTED = "new", "approved", "rejected"

    name = models.CharField(max_length=80)
    mobile = models.CharField(max_length=15, db_index=True)
    kind = models.CharField(max_length=10, choices=PlanKind.choices)
    amount = models.PositiveIntegerField()
    account = models.ForeignKey(Account, null=True, on_delete=models.PROTECT, related_name="requests")
    status = models.CharField(max_length=10, default=NEW, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    decided_at = models.DateTimeField(null=True)


class Plan(models.Model):
    account = models.ForeignKey(Account, on_delete=models.PROTECT, related_name="plans")
    kind = models.CharField(max_length=10, choices=PlanKind.choices)
    # Per month for the Card Scheme, once for the Monthly Income Plan.
    amount = models.PositiveIntegerField()
    # Card Scheme only: fixed when the plan starts, so a later rule change doesn't alter it.
    bonus = models.PositiveIntegerField(default=0)
    # Monthly Income Plan only: the day the money reached SIRE India.
    started_on = models.DateField(null=True)
    created_at = models.DateTimeField(auto_now_add=True)


class Instalment(models.Model):
    """One payment that a customer owes SIRE India."""

    DUE, PENDING, DONE = "due", "pending", "done"

    plan = models.ForeignKey(Plan, on_delete=models.PROTECT, related_name="instalments")
    number = models.PositiveSmallIntegerField()
    amount = models.PositiveIntegerField()
    due_on = models.DateField(null=True)
    status = models.CharField(max_length=10, default=DUE)

    class Meta:
        ordering = ["number"]
        constraints = [models.UniqueConstraint(fields=["plan", "number"], name="one_instalment_per_month")]


class Proof(models.Model):
    """A screenshot and transaction ID that a customer sent for an instalment."""

    PENDING, ACCEPTED, REJECTED = "pending", "accepted", "rejected"

    instalment = models.ForeignKey(Instalment, on_delete=models.PROTECT, related_name="proofs")
    transaction_id = models.CharField(max_length=40, db_index=True)
    # File name inside PRIVATE_DIR/screenshots. Served only by views.proof_image.
    image = models.CharField(max_length=60)
    status = models.CharField(max_length=10, default=PENDING, db_index=True)
    reason = models.CharField(max_length=200, blank=True)
    sent_at = models.DateTimeField(auto_now_add=True)
    decided_at = models.DateTimeField(null=True)

    class Meta:
        ordering = ["-id"]


class Payout(models.Model):
    """One monthly payout that SIRE India owes a customer."""

    plan = models.ForeignKey(Plan, on_delete=models.PROTECT, related_name="payouts")
    number = models.PositiveSmallIntegerField()
    amount = models.PositiveIntegerField()
    due_on = models.DateField(db_index=True)
    paid_on = models.DateField(null=True)
    transaction_id = models.CharField(max_length=40, blank=True)

    class Meta:
        ordering = ["number"]
        constraints = [models.UniqueConstraint(fields=["plan", "number"], name="one_payout_per_month")]


class Event(models.Model):
    """History: who did what, and when. Rows are only ever added."""

    at = models.DateTimeField(auto_now_add=True)
    actor = models.ForeignKey(Account, null=True, on_delete=models.PROTECT, related_name="+")
    customer = models.ForeignKey(Account, null=True, on_delete=models.PROTECT, related_name="events")
    text = models.CharField(max_length=400)

    class Meta:
        ordering = ["-id"]

    def save(self, *args, **kwargs):
        if self.pk:
            raise TypeError("History can't be changed.")
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        raise TypeError("History can't be deleted.")


class Attempt(models.Model):
    """Recent failed logins and account requests, to slow down guessing and spam."""

    key = models.CharField(max_length=120, db_index=True)
    at = models.DateTimeField(auto_now_add=True, db_index=True)
