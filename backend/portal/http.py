"""Small helpers shared by the JSON views."""

import json
from functools import wraps

from django.conf import settings
from django.http import JsonResponse


class ApiError(Exception):
    """A problem to show to the person, in plain words."""

    def __init__(self, message: str, status: int = 400, field: str | None = None):
        super().__init__(message)
        self.message, self.status, self.field = message, status, field

    def response(self) -> JsonResponse:
        body = {"error": self.message}
        if self.field:
            body["field"] = self.field
        return JsonResponse(body, status=self.status)


class PrivateResponseMiddleware:
    """Nothing this API returns may be kept by a browser, proxy or search engine."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if int(request.META.get("CONTENT_LENGTH") or 0) > settings.MAX_SCREENSHOT_BYTES + 100_000:
            # Refused before any of it is read, signed in or not.
            response = JsonResponse({"error": "That file is too big. Please send one under 5 MB."}, status=413)
        else:
            response = self.get_response(request)
        response["Cache-Control"] = "private, no-store"
        response["X-Robots-Tag"] = "noindex, nofollow"
        return response

    def process_exception(self, request, exception):
        return exception.response() if isinstance(exception, ApiError) else None


def read_json(request) -> dict:
    try:
        data = json.loads(request.body or b"{}")
    except ValueError:
        raise ApiError("That request could not be read.") from None
    if not isinstance(data, dict):
        raise ApiError("That request could not be read.")
    return data


def text(data: dict, name: str, label: str, max_length: int, required: bool = True) -> str:
    value = data.get(name)
    value = " ".join(value.split()) if isinstance(value, str) else ""
    if required and not value:
        raise ApiError(f"{label} is needed.", field=name)
    if len(value) > max_length:
        raise ApiError(f"{label} is too long.", field=name)
    return value


def signed_in(role: str):
    """Allow only a signed-in person with this role. Others get 401, never a hint."""

    def decorate(view):
        @wraps(view)
        def wrapper(request, *args, **kwargs):
            user = request.user
            if not user.is_authenticated or user.role != role:
                raise ApiError("Please log in.", 401)
            if user.must_change_password:
                raise ApiError("Please choose your own password first.", 403)
            return view(request, *args, **kwargs)

        return wrapper

    return decorate


def not_found(request, exception=None):
    return JsonResponse({"error": "Not found."}, status=404)


def server_error(request):
    return JsonResponse({"error": "Something went wrong. Please try again."}, status=500)


def csrf_failure(request, reason=""):
    return JsonResponse({"error": "This page was open for too long. Please reload it and try again."}, status=403)
