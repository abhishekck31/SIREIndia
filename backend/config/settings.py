"""Settings for the SIRE India customer portal API.

Everything secret or specific to a server comes from backend/.env (see env.example).
"""

import os
import sys
from datetime import date
from pathlib import Path

from django.core.exceptions import ImproperlyConfigured
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")


def env_list(name: str) -> list[str]:
    return [item.strip() for item in os.environ.get(name, "").split(",") if item.strip()]


def env_int(name: str, default: int, low: int, high: int) -> int:
    raw = os.environ.get(name, "").strip()
    try:
        value = int(raw) if raw else default
    except ValueError:
        raise ImproperlyConfigured(f"{name} must be a whole number, not {raw!r}.") from None
    if not low <= value <= high:
        raise ImproperlyConfigured(f"{name} must be between {low} and {high}.")
    return value


# DEBUG is for local development only. Never set it on the live server.
DEBUG = os.environ.get("DEBUG") == "1"
TESTING = "test" in sys.argv

SECRET_KEY = os.environ.get("SECRET_KEY", "")
if not SECRET_KEY:
    if not (DEBUG or TESTING):
        raise ImproperlyConfigured("SECRET_KEY is empty. Fill it in backend/.env.")
    SECRET_KEY = "local-development-only"

ALLOWED_HOSTS = env_list("ALLOWED_HOSTS") or (["localhost", "127.0.0.1"] if DEBUG else [])
CSRF_TRUSTED_ORIGINS = env_list("SITE_ORIGINS")

INSTALLED_APPS = [
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "portal",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "portal.http.PrivateResponseMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
]

ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"
APPEND_SLASH = False
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

PRIVATE_DIR = Path(os.environ.get("PRIVATE_DIR") or BASE_DIR / "private")

# --- Database ---------------------------------------------------------------
if os.environ.get("DB_ENGINE", "sqlite") == "mysql":
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.mysql",
            "NAME": os.environ.get("DB_NAME", ""),
            "USER": os.environ.get("DB_USER", ""),
            "PASSWORD": os.environ.get("DB_PASSWORD", ""),
            "HOST": os.environ.get("DB_HOST", ""),
            "OPTIONS": {"charset": "utf8mb4", "init_command": "SET sql_mode='STRICT_TRANS_TABLES'"},
        }
    }
else:
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.sqlite3",
            "NAME": PRIVATE_DIR / "portal.sqlite3",
            # Take the write lock at the start of a transaction, so that two people
            # saving at once wait for each other instead of failing.
            "OPTIONS": {"timeout": 20, "transaction_mode": "IMMEDIATE"},
        }
    }
    PRIVATE_DIR.mkdir(parents=True, exist_ok=True)

# --- Sign-in ------------------------------------------------------------------
AUTH_USER_MODEL = "portal.Account"
AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator", "OPTIONS": {"min_length": 8}},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]
if TESTING:
    PASSWORD_HASHERS = ["django.contrib.auth.hashers.MD5PasswordHasher"]

SESSION_COOKIE_NAME = "sire_session"
SESSION_COOKIE_AGE = 60 * 60 * 12
SESSION_COOKIE_HTTPONLY = True
SESSION_COOKIE_SAMESITE = "Lax"
CSRF_COOKIE_NAME = "sire_csrf"
CSRF_COOKIE_SAMESITE = "Lax"
CSRF_FAILURE_VIEW = "portal.http.csrf_failure"
SESSION_COOKIE_SECURE = CSRF_COOKIE_SECURE = not (DEBUG or TESTING)

# PythonAnywhere's front server sets this header on every request.
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
SECURE_CONTENT_TYPE_NOSNIFF = True
SECURE_REFERRER_POLICY = "same-origin"

# --- Uploads --------------------------------------------------------------------
MAX_SCREENSHOT_BYTES = 5 * 1024 * 1024
DATA_UPLOAD_MAX_MEMORY_SIZE = 100 * 1024
FILE_UPLOAD_PERMISSIONS = 0o600

# --- Language and time ------------------------------------------------------------
LANGUAGE_CODE = "en-in"
TIME_ZONE = "Asia/Kolkata"
USE_TZ = True
USE_I18N = False

# --- Payment details and rules ------------------------------------------------------
PORTAL = {
    "UPI_ID": os.environ.get("UPI_ID", "").strip(),
    "UPI_NAME": os.environ.get("UPI_NAME", "").strip() or "SIRE India",
    "BANK_ACCOUNT_NAME": os.environ.get("BANK_ACCOUNT_NAME", "").strip(),
    "BANK_NAME": os.environ.get("BANK_NAME", "").strip(),
    "BANK_ACCOUNT_NUMBER": os.environ.get("BANK_ACCOUNT_NUMBER", "").strip(),
    "BANK_IFSC": os.environ.get("BANK_IFSC", "").strip(),
    "CARD_DUE_DAY": env_int("CARD_DUE_DAY", 5, 1, 28),
    "PAYOUT_START_MONTHS": env_int("PAYOUT_START_MONTHS", 1, 0, 12),
    "PAYOUT_EARLY_DAYS": env_int("PAYOUT_EARLY_DAYS", 3, 0, 31),
    "NEW_PASSWORD_AT_FIRST_LOGIN": os.environ.get("NEW_PASSWORD_AT_FIRST_LOGIN", "1").strip() != "0",
    # Pretend it is another day. Works only in local development, for demos.
    "DEMO_TODAY": date.fromisoformat(os.environ["DEMO_TODAY"]) if DEBUG and os.environ.get("DEMO_TODAY") else None,
}
