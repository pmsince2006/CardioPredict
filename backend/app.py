"""
Local Flask inference server for CardioPredict.
Loads the serialized Logistic Regression pipeline once at startup and exposes
POST /predict for the Vite/React frontend.
"""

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

if not MODEL_PATH.exists():
    raise RuntimeError(
        f"Trained model file not found at {MODEL_PATH}. "
        "Run export_model.py first to serialize final_model.pkl."
    )

# Load pipeline once at startup (StandardScaler + LogisticRegression)
model_pipeline = joblib.load(MODEL_PATH)

app = Flask(__name__)

default_origins = ["http://localhost:5173", "http://127.0.0.1:5173"]
extra_origin = os.environ.get("FRONTEND_ORIGIN")
allowed_origins = (
    [*default_origins, extra_origin] if extra_origin else default_origins
)

CORS(
    app,
    resources={r"/predict": {"origins": allowed_origins}},
    methods=["POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


@app.get("/health")
def health():
    return jsonify({"status": "ok", "model": "Logistic Regression"})


@app.post("/predict")
def predict():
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

        try:
            numeric_val = float(payload[frontend_key])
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
        return (
            jsonify(
                {"error": "Unable to generate prediction for the submitted inputs."}
            ),
            500,
        )


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=False)
