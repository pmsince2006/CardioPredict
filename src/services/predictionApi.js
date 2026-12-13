/**
 * Isolated ML API Integration Layer
 * ---------------------------------------------------------------------------
 * This module is the ONLY place where the React frontend communicates with the
 * external trained machine-learning model backend (exported from Google Colab).
 *
 * Replace or configure `PREDICT_ENDPOINT` via `VITE_PREDICT_ENDPOINT` when
 * connecting your Flask / FastAPI model server.
 */

export const PREDICT_ENDPOINT =
  import.meta.env.VITE_PREDICT_ENDPOINT || "http://localhost:5000/predict";

/**
 * Exact 13 dataset feature keys expected by the trained ML model.
 * (`id` and target `Heart Disease` are intentionally excluded.)
 */
export const DATASET_FEATURE_KEYS = [
  "Age",
  "Sex",
  "Chest pain type",
  "BP",
  "Cholesterol",
  "FBS over 120",
  "EKG results",
  "Max HR",
  "Exercise angina",
  "ST depression",
  "Slope of ST",
  "Number of vessels fluro",
  "Thallium",
];

/**
 * Normalizes the response returned by the ML backend without fabricating
 * predictions or probability/confidence metrics.
 *
 * Supported backend payload formats:
 * - { "prediction": "Presence" | "Absence", "probability"?: number }
 * - { "prediction": 1 | 0, "probability"?: number }
 * - { "Heart Disease": "Presence" | "Absence", "probability"?: number }
 */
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
    if (normalized === "presence" || normalized === "1" || normalized === "yes") {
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
 * Sends the 13 clinical input features as structured JSON to the ML backend.
 *
 * @param {Record<string, number>} inputData - Exact 13 dataset features.
 * @returns {Promise<{ prediction: string, probability: number | null, modelName: string | null }>}
 */
export async function predictHeartDisease(inputData) {
  const payload = {};
  for (const key of DATASET_FEATURE_KEYS) {
    payload[key] = Number(inputData[key]);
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
      serverMessage = errBody?.detail || errBody?.error || errBody?.message || "";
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
