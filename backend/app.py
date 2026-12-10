from flask import Flask, jsonify
from werkzeug.exceptions import HTTPException

from config import API_HOST, API_PORT, MAX_REQUEST_BYTES
from routes.assessment import assessment_bp
from routes.results import results_bp


def create_app() -> Flask:
    app = Flask(__name__)
    app.config["MAX_CONTENT_LENGTH"] = MAX_REQUEST_BYTES
    app.register_blueprint(assessment_bp)
    app.register_blueprint(results_bp)

    @app.get("/api/health")
    def health_check():
        return jsonify({"status": "success", "service": "Secure.me Backend API"})

    @app.after_request
    def tambah_header_keamanan(response):
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["Cache-Control"] = "no-store"
        return response

    @app.errorhandler(HTTPException)
    def kesalahan_http(err: HTTPException):
        return jsonify({"status": "error", "message": err.name}), err.code

    @app.errorhandler(Exception)
    def kesalahan_tak_terduga(err: Exception):
        app.logger.exception("Kesalahan tak terduga: %s", err)
        return jsonify({"status": "error", "message": "Terjadi kesalahan pada server."}), 500

    return app


if __name__ == "__main__":
    print(f"Secure.me API berjalan di http://{API_HOST}:{API_PORT}  (Ctrl+C untuk berhenti)")
    create_app().run(host=API_HOST, port=API_PORT, debug=False)
