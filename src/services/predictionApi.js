/**
 * Isolated ML API Integration Layer
 * ---------------------------------------------------------------------------
 * Communicates with the local Flask server wrapping the serialized
 * Logistic Regression pipeline (backend/model/final_model.pkl).
 */

import { PREDICTION_FEATURE_ORDER } from "../config/featuresConfig";

export const PREDICT_ENDPOINT =
  import.meta.env.VITE_PREDICT_ENDPOINT || "http://localhost:5000/predict";

function normalizePredictionResponse(data) {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid response format received from the prediction API.");
  }

  const rawPrediction =
    data.prediction ?? data["Heart Disease"] ?? data.result ?? data.label;

  if (rawPrediction === undefined || rawPrediction === null) {
    throw new Error(
      "Prediction API response did not include a prediction value."
    );
  }

  let predictionLabel;
  if (typeof rawPrediction === "string") {
    const normalized = rawPrediction.trim().toLowerCase();
    if (
      normalized === "presence" ||
      normalized === "1" ||
      normalized === "yes"
    ) {
      predictionLabel = "Presence";
    } else if (
      normalized === "absence" ||
      normalized === "0" ||
      normalized === "no"
    ) {
      predictionLabel = "Absence";
    } else {
      predictionLabel = rawPrediction;
    }
  } else if (typeof rawPrediction === "number") {
    predictionLabel = rawPrediction === 1 ? "Presence" : "Absence";
  } else {
    throw new Error("Unsupported prediction value returned by the API.");
  }

  const rawProbability =
    typeof data.probability === "number"
      ? data.probability
      : typeof data.confidence === "number"
        ? data.confidence
        : null;

  return {
    prediction: predictionLabel,
    probability: rawProbability,
    modelName: typeof data.model === "string" ? data.model : null,
  };
}

/**
 * Sends the 13 ordered numerical input features as JSON to POST /predict.
 *
 * @param {Record<string, number>} inputData - Ordered 13 dataset features.
 */
export async function predictHeartDisease(inputData) {
  const payload = {};
  for (const key of PREDICTION_FEATURE_ORDER) {
    const val = Number(inputData[key]);
    if (!Number.isFinite(val)) {
      throw new Error(`Invalid numeric value provided for "${key}".`);
    }
    payload[key] = val;
  }

  let response;
  try {
    response = await fetch(PREDICT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Unable to connect to the prediction service. Please make sure the local ML server is running."
    );
  }

  if (!response.ok) {
    let serverMessage = "";
    try {
      const errBody = await response.json();
      serverMessage =
        errBody?.detail || errBody?.error || errBody?.message || "";
    } catch {
      // Ignore non-JSON error responses
    }
    throw new Error(
      serverMessage ||
        "Unable to connect to the prediction service. Please make sure the local ML server is running."
    );
  }

  const data = await response.json();
  return normalizePredictionResponse(data);
}
