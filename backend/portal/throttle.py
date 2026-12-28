"""Slow down password guessing and form spam, using the database so it needs no extra service."""

from datetime import timedelta

from django.utils import timezone

from .http import ApiError
from .models import Attempt


def address(request) -> str:
    """The visitor's address. The website forwards it, so it may be made up: never rely on it alone."""
    forwarded = request.META.get("HTTP_X_FORWARDED_FOR", "").split(",")[0].strip()
    return (forwarded or request.META.get("REMOTE_ADDR", ""))[:45]


def check(key: str, limit: int, minutes: int) -> None:
    since = timezone.now() - timedelta(minutes=minutes)
    if Attempt.objects.filter(key=key, at__gte=since).count() >= limit:
        raise ApiError(f"Too many tries. Please wait {minutes} minutes and try again.", 429)


def count(*keys: str) -> None:
    Attempt.objects.filter(at__lt=timezone.now() - timedelta(days=1)).delete()
    Attempt.objects.bulk_create(Attempt(key=key) for key in keys)


def forget(*keys: str) -> None:
    Attempt.objects.filter(key__in=keys).delete()
