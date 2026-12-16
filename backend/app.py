"""
Flask inference server for CardioPredict.
Loads the serialized Logistic Regression pipeline once at startup and exposes
GET /health and POST /predict for local Vite dev and Vercel production.
"""

import logging
import math
import os
from pathlib import Path

import joblib
import pandas as pd
from flask import Flask, jsonify, request
from flask_cors import CORS

MODEL_PATH = Path(__file__).resolve().parent / "model" / "final_model.pkl"

# Maps frontend JSON keys to exact training DataFrame columns in exact order.
# Derived directly from cleaned_heart_disease_dataset.csv & CE_2(FINAL) (1).ipynb.
FEATURE_MAPPING = [
    ("Age", "age"),
    ("Sex", "sex"),
    ("Chest pain type", "cp"),
    ("BP", "trestbps"),
    ("Cholesterol", "chol"),
    ("FBS over 120", "fbs"),
    ("EKG results", "restecg"),
    ("Max HR", "thalach"),
    ("Exercise angina", "exang"),
    ("ST depression", "oldpeak"),
    ("Slope of ST", "slope"),
    ("Number of vessels fluro", "ca"),
    ("Thallium", "thal"),
]

TARGET_LABELS = {
    0: "Absence",
    1: "Presence",
}

LOCAL_DEV_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
]

logger = logging.getLogger(__name__)


def load_model_pipeline(model_path: Path):
    if not model_path.exists():
        logger.error("Trained model file not found at %s", model_path)
        return None
    try:
        return joblib.load(model_path)
    except Exception as exc:
        logger.exception("Failed to load serialized ML pipeline: %s", exc)
        return None


def parse_allowed_origins() -> list[str]:
    origins: list[str] = []

    raw_multi = os.environ.get("FRONTEND_ORIGINS", "")
    raw_single = os.environ.get("FRONTEND_ORIGIN", "")
    for item in [*raw_multi.split(","), *raw_single.split(",")]:
        cleaned = item.strip().rstrip("/")
        if cleaned and cleaned != "*" and cleaned not in origins:
            origins.append(cleaned)

    allow_local = os.environ.get("ALLOW_LOCAL_ORIGINS", "true").strip().lower()
    if allow_local in ("1", "true", "yes"):
        for local_origin in LOCAL_DEV_ORIGINS:
            if local_origin not in origins:
                origins.append(local_origin)

    return origins


# Load pipeline once at module startup (StandardScaler + LogisticRegression)
model_pipeline = load_model_pipeline(MODEL_PATH)

app = Flask(__name__)

allowed_origins = parse_allowed_origins()

CORS(
    app,
    resources={
        r"/predict": {"origins": allowed_origins, "methods": ["POST", "OPTIONS"]},
        r"/health": {"origins": allowed_origins, "methods": ["GET", "OPTIONS"]},
    },
    allow_headers=["Content-Type"],
)


@app.get("/health")
def health():
    if model_pipeline is None:
        return (
            jsonify(
                {
                    "status": "error",
                    "model_loaded": False,
                    "error": "Prediction model failed to load.",
                }
            ),
            503,
        )

    return (
        jsonify(
            {
                "status": "ok",
                "model_loaded": True,
                "model": "Logistic Regression",
            }
        ),
        200,
    )


@app.post("/predict")
def predict():
    if model_pipeline is None:
        return (
            jsonify({"error": "Prediction model is currently unavailable."}),
            503,
        )

    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400

    row = {}
    for frontend_key, model_col in FEATURE_MAPPING:
        if frontend_key not in payload or payload[frontend_key] in (None, ""):
            return (
                jsonify({"error": f"Missing required field: '{frontend_key}'."}),
                400,
            )

        raw_val = payload[frontend_key]
        if isinstance(raw_val, bool):
            return (
                jsonify(
                    {"error": f"Field '{frontend_key}' must be a valid number."}
                ),
                400,
            )

        try:
            numeric_val = float(raw_val)
        except (TypeError, ValueError):
            return (
                jsonify(
                    {"error": f"Field '{frontend_key}' must be a valid number."}
                ),
                400,
            )

        if not math.isfinite(numeric_val):
            return (
                jsonify(
                    {"error": f"Field '{frontend_key}' must be a finite number."}
                ),
                400,
            )

        row[model_col] = numeric_val

    try:
        input_df = pd.DataFrame([row], columns=[col for _, col in FEATURE_MAPPING])
        raw_pred = int(model_pipeline.predict(input_df)[0])
        prediction_label = TARGET_LABELS.get(raw_pred)
        if prediction_label is None:
            return jsonify({"error": "Unexpected model output class."}), 500

        response_body = {"prediction": prediction_label}

        if hasattr(model_pipeline, "predict_proba"):
            probabilities = model_pipeline.predict_proba(input_df)[0]
            classes = list(model_pipeline.classes_)
            if 1 in classes:
                prob_presence = float(probabilities[classes.index(1)])
                response_body["probability"] = round(prob_presence, 4)

        return jsonify(response_body), 200
    except Exception:
        logger.exception("Inference error during /predict")
        return (
            jsonify(
                {"error": "Unable to generate prediction for the submitted inputs."}
            ),
            500,
        )


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    host = "0.0.0.0" if os.environ.get("PORT") else "127.0.0.1"
    app.run(host=host, port=port, debug=False)
