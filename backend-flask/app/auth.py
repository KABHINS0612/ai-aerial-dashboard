from __future__ import annotations

from functools import wraps
from datetime import datetime, timedelta, timezone

import jwt


def sign_token(*, jwt_secret: str, user_id: str, email: str, role: str) -> str:
    if not jwt_secret:
        raise RuntimeError("JWT_SECRET is missing")

    now = datetime.now(tz=timezone.utc)
    payload = {
        "sub": user_id,
        "email": email,
        "role": role,
        "iat": int(now.timestamp()),
        "exp": int((now + timedelta(days=7)).timestamp()),
    }
    return jwt.encode(payload, jwt_secret, algorithm="HS256")


def decode_token(*, jwt_secret: str, token: str) -> dict:
    if not jwt_secret:
        raise RuntimeError("JWT_SECRET is missing")
    return jwt.decode(token, jwt_secret, algorithms=["HS256"])


def require_auth(app_config):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            from flask import request, jsonify

            header = request.headers.get("Authorization", "")
            token = header.removeprefix("Bearer ").strip() if header.startswith("Bearer ") else ""
            if not token:
                return jsonify({"error": "Unauthorized"}), 401
            try:
                decoded = decode_token(jwt_secret=app_config.JWT_SECRET, token=token)
                request.user = decoded  # type: ignore[attr-defined]
                return fn(*args, **kwargs)
            except Exception:
                return jsonify({"error": "Unauthorized"}), 401

        return wrapper

    return decorator

