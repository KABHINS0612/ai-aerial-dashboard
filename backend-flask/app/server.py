from __future__ import annotations

import bcrypt
from flask import Flask, jsonify, request
from flask_cors import CORS

from .config import Config
from .db import db, User
from .auth import sign_token, require_auth


def create_app() -> Flask:
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(app, origins=[Config.CLIENT_ORIGIN], supports_credentials=True)
    db.init_app(app)

    with app.app_context():
        db.create_all()

        def public_user(user: User):
            return {
                "id": user.id,
                "email": user.email,
                "role": user.role,
            }

        def bootstrap_admin():
            if not Config.BOOTSTRAP_ADMIN_EMAIL or not Config.BOOTSTRAP_ADMIN_PASSWORD:
                return
            email = Config.BOOTSTRAP_ADMIN_EMAIL.strip().lower()
            existing = User.query.filter_by(email=email).first()
            if existing:
                return
            pw_hash = bcrypt.hashpw(Config.BOOTSTRAP_ADMIN_PASSWORD.encode("utf-8"), bcrypt.gensalt())
            admin_user = User(
                email=email,
                password_hash=pw_hash.decode("utf-8"),
                role="admin",
            )
            db.session.add(admin_user)
            db.session.commit()

        bootstrap_admin()

    @app.get("/health")
    def health():
        return jsonify({"ok": True})

    @app.post("/api/auth/register")
    def register():
        body = request.get_json(silent=True) or {}
        email = body.get("email")
        password = body.get("password")
        if not email or not password:
            return jsonify({"error": "Email and password are required"}), 400
        if not isinstance(email, str) or not isinstance(password, str):
            return jsonify({"error": "Invalid payload"}), 400
        if len(password) < 6:
            return jsonify({"error": "Password must be at least 6 characters"}), 400

        normalized_email = email.strip().lower()
        if User.query.filter_by(email=normalized_email).first():
            return jsonify({"error": "Email already registered"}), 409

        pw_hash = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")
        user = User(email=normalized_email, password_hash=pw_hash, role="operator")
        db.session.add(user)
        db.session.commit()

        token = sign_token(jwt_secret=Config.JWT_SECRET, user_id=user.id, email=normalized_email, role="operator")
        return jsonify({"token": token, "user": public_user(user)}), 201

    @app.post("/api/auth/login")
    def login():
        body = request.get_json(silent=True) or {}
        email = body.get("email")
        password = body.get("password")
        if not email or not password:
            return jsonify({"error": "Email and password are required"}), 400

        normalized_email = str(email).strip().lower()
        user = User.query.filter_by(email=normalized_email).first()
        if not user:
            return jsonify({"error": "Invalid credentials"}), 401

        pw_hash = str(user.password_hash or "").encode("utf-8")
        if not bcrypt.checkpw(str(password).encode("utf-8"), pw_hash):
            return jsonify({"error": "Invalid credentials"}), 401

        token = sign_token(
            jwt_secret=Config.JWT_SECRET,
            user_id=user.id,
            email=user.email,
            role=user.role,
        )
        return jsonify({"token": token, "user": public_user(user)})

    @app.get("/api/me")
    @require_auth(Config)
    def me():
        decoded = getattr(request, "user", None) or {}
        user_id = decoded.get("sub")
        if not user_id:
            return jsonify({"error": "Unauthorized"}), 401

        user = User.query.filter_by(id=user_id).first()
        if not user:
            return jsonify({"error": "User not found"}), 404
        return jsonify({"user": public_user(user)})

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=Config.PORT, debug=True)

