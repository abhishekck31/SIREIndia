"""Payment screenshots: checked, made smaller, and kept out of reach of any public link."""

import secrets
import warnings
from pathlib import Path

from django.conf import settings
from PIL import Image, ImageOps

from .http import ApiError

FORMATS = ("JPEG", "PNG", "WEBP")
MAX_PIXELS = 40_000_000
MAX_SIDE = 2000


def folder() -> Path:
    return settings.PRIVATE_DIR / "screenshots"


def path(name: str) -> Path:
    return folder() / name


def save(upload) -> str:
    """Store an uploaded picture and return its file name.

    The picture is drawn again as a new JPEG. That drops hidden data such as the place
    it was taken, and anything that isn't really a picture fails here.
    """
    if upload is None:
        raise ApiError("Please add the payment screenshot.", field="screenshot")
    if upload.size > settings.MAX_SCREENSHOT_BYTES:
        raise ApiError("That picture is too big. Please send one under 5 MB.", field="screenshot")
    try:
        with warnings.catch_warnings():
            warnings.simplefilter("error", Image.DecompressionBombWarning)
            with Image.open(upload, formats=FORMATS) as source:
                if source.width * source.height > MAX_PIXELS:
                    raise ValueError("too many pixels")
                picture = ImageOps.exif_transpose(source).convert("RGB")
    except Exception:
        raise ApiError("That file isn't a picture we can open. Please send a JPG or PNG.", field="screenshot") from None
    picture.thumbnail((MAX_SIDE, MAX_SIDE))
    folder().mkdir(parents=True, exist_ok=True)
    name = f"{secrets.token_hex(16)}.jpg"
    picture.save(path(name), "JPEG", quality=80, optimize=True)
    path(name).chmod(0o600)
    return name


def delete(name: str) -> None:
    path(name).unlink(missing_ok=True)
