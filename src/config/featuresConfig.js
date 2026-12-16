/**
 * Central Feature, Mapping, Threshold, and Evaluation Configuration
 * ---------------------------------------------------------------------------
 * Single source of truth derived from `cleaned_heart_disease_dataset.csv`
 * (8,000-row training split, test_size=0.20, random_state=42) and
 * `CE_2(FINAL) (1).ipynb`.
 *
 * Continuous range options map to the exact training-set median within each
 * range. Categorical options map to the exact integer encoding used in training.
 */

export const PREDICTION_FEATURE_ORDER = [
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
 * Configurable project-defined probability category thresholds (NOT medically
 * validated diagnostic risk tiers). Based on the saved Logistic Regression
 * model's Presence probability output P(target = 1).
 */
export const PROBABILITY_CATEGORY_CONFIG = {
  lowMax: 0.35, // < 35%  -> Low
  mediumMax: 0.65, // 35% to < 65% -> Medium; >= 65% -> High
  categories: {
    Low: {
      label: "Low",
      rangeLabel: "Below 35%",
      description:
        "The model's estimated probability of the Presence class falls below 35% (project-defined low band).",
    },
    Medium: {
      label: "Medium",
      rangeLabel: "35% – 64.9%",
      description:
        "The model's estimated probability of the Presence class falls in the 35%–64.9% project-defined intermediate band near the 50% classification boundary.",
    },
    High: {
      label: "High",
      rangeLabel: "65% and above",
      description:
        "The model's estimated probability of the Presence class is 65% or higher (project-defined high band).",
    },
  },
};

export function getProbabilityCategory(probability) {
  if (typeof probability !== "number" || Number.isNaN(probability)) {
    return null;
  }
  const normalized = probability > 1 ? probability / 100 : probability;
  if (normalized < PROBABILITY_CATEGORY_CONFIG.lowMax) {
    return PROBABILITY_CATEGORY_CONFIG.categories.Low;
  }
  if (normalized < PROBABILITY_CATEGORY_CONFIG.mediumMax) {
    return PROBABILITY_CATEGORY_CONFIG.categories.Medium;
  }
  return PROBABILITY_CATEGORY_CONFIG.categories.High;
}

export const FEATURE_GROUPS = [
  "Personal Information",
  "Clinical Measurements",
  "Heart Test Information",
];

export const FEATURE_DEFINITIONS = [
  {
    key: "Age",
    datasetColumn: "age",
    label: "Age",
    group: "Personal Information",
    unit: "years",
    inputType: "continuous-range",
    datasetRange: "29 – 77 years (Training median: 54)",
    description:
      "Your current age in years. Select the age group that includes your age.",
    whatItMeasures:
      "The patient's chronological age in completed years at the time of clinical evaluation.",
    whyIncluded:
      "Cardiovascular risk patterns in the dataset vary significantly across age groups, making age a foundational demographic predictor.",
    options: [
      { id: "age_29_39", label: "29 – 39 years", numericValue: 37, detail: "Training median: 37 yrs" },
      { id: "age_40_49", label: "40 – 49 years", numericValue: 44, detail: "Training median: 44 yrs" },
      { id: "age_50_59", label: "50 – 59 years", numericValue: 54, detail: "Training median: 54 yrs" },
      { id: "age_60_69", label: "60 – 69 years", numericValue: 63, detail: "Training median: 63 yrs" },
      { id: "age_70_77", label: "70 – 77 years", numericValue: 70, detail: "Training median: 70 yrs" },
    ],
  },
  {
    key: "Sex",
    datasetColumn: "sex",
    label: "Sex",
    group: "Personal Information",
    unit: null,
    inputType: "categorical",
    datasetRange: "0 = Female, 1 = Male",
    description: "Biological sex recorded in the clinical dataset.",
    whatItMeasures:
      "Biological sex as encoded in the dataset (1 for Male, 0 for Female).",
    whyIncluded:
      "Observed heart disease incidence rates in the training data differ between male and female patient records.",
    options: [
      { id: "sex_1", label: "Male", numericValue: 1, detail: "Encoded as 1" },
      { id: "sex_0", label: "Female", numericValue: 0, detail: "Encoded as 0" },
    ],
  },
  {
    key: "BP",
    datasetColumn: "trestbps",
    label: "Resting Blood Pressure",
    group: "Clinical Measurements",
    unit: "mm Hg",
    inputType: "continuous-range",
    datasetRange: "94 – 200 mm Hg (Training median: 130)",
    description:
      "The pressure in your arteries when your heart is resting between beats. Measured in mm Hg.",
    whatItMeasures:
      "Resting systolic blood pressure recorded upon clinical admission in millimeters of mercury (mm Hg).",
    whyIncluded:
      "Elevated resting arterial pressure places additional workload on blood vessels and the heart muscle over time.",
    options: [
      { id: "bp_below_120", label: "Below 120 mm Hg (94 – 119)", numericValue: 110, detail: "Training median: 110 mm Hg" },
      { id: "bp_120_129", label: "120 – 129 mm Hg", numericValue: 120, detail: "Training median: 120 mm Hg" },
      { id: "bp_130_139", label: "130 – 139 mm Hg", numericValue: 130, detail: "Training median: 130 mm Hg" },
      { id: "bp_140_159", label: "140 – 159 mm Hg", numericValue: 140, detail: "Training median: 140 mm Hg" },
      { id: "bp_160_plus", label: "160 mm Hg or higher (160 – 200)", numericValue: 160, detail: "Training median: 160 mm Hg" },
    ],
  },
  {
    key: "Cholesterol",
    datasetColumn: "chol",
    label: "Cholesterol",
    group: "Clinical Measurements",
    unit: "mg/dL",
    inputType: "continuous-range",
    datasetRange: "149 – 417 mg/dL in training (up to 564 full)",
    description:
      "Total serum cholesterol level in your blood, measured in mg/dL.",
    whatItMeasures:
      "Total blood cholesterol concentration in milligrams per deciliter (mg/dL).",
    whyIncluded:
      "Blood lipid levels are a standard clinical measurement evaluated alongside other markers when modeling cardiovascular risk.",
    options: [
      { id: "chol_under_200", label: "Under 200 mg/dL (149 – 199)", numericValue: 197, detail: "Training median: 197 mg/dL" },
      { id: "chol_200_239", label: "200 – 239 mg/dL", numericValue: 226, detail: "Training median: 226 mg/dL" },
      { id: "chol_240_279", label: "240 – 279 mg/dL", numericValue: 256, detail: "Training median: 256 mg/dL" },
      { id: "chol_280_plus", label: "280 mg/dL or higher (280 – 417)", numericValue: 295, detail: "Training median: 295 mg/dL" },
    ],
  },
  {
    key: "Max HR",
    datasetColumn: "thalach",
    label: "Maximum Heart Rate",
    group: "Clinical Measurements",
    unit: "bpm",
    inputType: "continuous-range",
    datasetRange: "71 – 202 bpm (Training median: 157)",
    description: "The highest heart rate recorded during exercise testing, in bpm.",
    whatItMeasures:
      "Peak heart rate achieved during a graded exercise test, measured in beats per minute (bpm).",
    whyIncluded:
      "Exercise heart-rate response reflects how well the cardiovascular system meets increased physical demand.",
    options: [
      { id: "hr_below_120", label: "Below 120 bpm (71 – 119)", numericValue: 109, detail: "Training median: 109 bpm" },
      { id: "hr_120_139", label: "120 – 139 bpm", numericValue: 129, detail: "Training median: 129 bpm" },
      { id: "hr_140_159", label: "140 – 159 bpm", numericValue: 150, detail: "Training median: 150 bpm" },
      { id: "hr_160_179", label: "160 – 179 bpm", numericValue: 168, detail: "Training median: 168 bpm" },
      { id: "hr_180_plus", label: "180 bpm or higher (180 – 202)", numericValue: 182, detail: "Training median: 182 bpm" },
    ],
  },
  {
    key: "ST depression",
    datasetColumn: "oldpeak",
    label: "ST Depression (Oldpeak)",
    group: "Clinical Measurements",
    unit: "mm",
    inputType: "continuous-range",
    datasetRange: "0.0 – 6.1 in training (Training median: 0.2)",
    description:
      "The ST-segment depression measured during an exercise test compared with rest.",
    whatItMeasures:
      "Downward shift of the ECG ST segment induced by exercise relative to the resting baseline.",
    whyIncluded:
      "Exercise-induced ST depression is one of the strongest ECG indicators associated with myocardial ischemia patterns in the dataset.",
    options: [
      { id: "op_0", label: "0.0 — None (No ST depression)", numericValue: 0.0, detail: "Training median: 0.0" },
      { id: "op_01_10", label: "0.1 – 1.0 — Mild", numericValue: 0.6, detail: "Training median: 0.6" },
      { id: "op_11_20", label: "1.1 – 2.0 — Moderate", numericValue: 1.6, detail: "Training median: 1.6" },
      { id: "op_21_30", label: "2.1 – 3.0 — Marked", numericValue: 2.6, detail: "Training median: 2.6" },
      { id: "op_31_plus", label: "Above 3.0 (3.1 – 6.1)", numericValue: 3.6, detail: "Training median: 3.6" },
    ],
  },
  {
    key: "Chest pain type",
    datasetColumn: "cp",
    label: "Chest Pain Type",
    group: "Heart Test Information",
    unit: null,
    inputType: "categorical",
    datasetRange: "1, 2, 3, 4",
    description:
      "Select the category that best matches the recorded chest pain type.",
    whatItMeasures:
      "Clinical classification of chest discomfort across four standard categories (Typical Angina, Atypical Angina, Non-anginal Pain, or Asymptomatic).",
    whyIncluded:
      "Different chest pain presentations carry distinct statistical associations with coronary artery findings in the dataset.",
    options: [
      { id: "cp_1", label: "Typical Angina (Code 1)", numericValue: 1, detail: "Substernal chest discomfort provoked by exertion" },
      { id: "cp_2", label: "Atypical Angina (Code 2)", numericValue: 2, detail: "Chest discomfort meeting some angina characteristics" },
      { id: "cp_3", label: "Non-anginal Pain (Code 3)", numericValue: 3, detail: "Chest pain not typical of cardiac angina" },
      { id: "cp_4", label: "Asymptomatic (Code 4)", numericValue: 4, detail: "No typical chest pain symptoms reported" },
    ],
  },
  {
    key: "EKG results",
    datasetColumn: "restecg",
    label: "Resting ECG Results",
    group: "Heart Test Information",
    unit: null,
    inputType: "categorical",
    datasetRange: "0, 1, 2",
    description:
      "Summary finding from a resting electrocardiogram (ECG/EKG) test.",
    whatItMeasures:
      "Electrical activity patterns recorded at rest: Normal (0), ST-T Wave Abnormality (1), or Left Ventricular Hypertrophy (2).",
    whyIncluded:
      "Resting ECG abnormalities provide baseline electrical signals that help differentiate heart disease classes.",
    options: [
      { id: "ekg_0", label: "Normal (Code 0)", numericValue: 0, detail: "Normal resting ECG trace" },
      { id: "ekg_1", label: "ST-T Wave Abnormality (Code 1)", numericValue: 1, detail: "T-wave inversion or ST elevation/depression" },
      { id: "ekg_2", label: "Left Ventricular Hypertrophy (Code 2)", numericValue: 2, detail: "Probable or definite hypertrophy by Estes criteria" },
    ],
  },
  {
    key: "FBS over 120",
    datasetColumn: "fbs",
    label: "Fasting Blood Sugar > 120 mg/dL",
    group: "Heart Test Information",
    unit: "mg/dL",
    inputType: "categorical",
    datasetRange: "0 = ≤ 120 mg/dL, 1 = > 120 mg/dL",
    description:
      "Whether fasting blood sugar exceeded 120 mg/dL (Yes or No).",
    whatItMeasures:
      "Binary indicator of elevated fasting blood glucose above 120 mg/dL.",
    whyIncluded:
      "Elevated fasting blood glucose is a metabolic indicator included in standard cardiovascular datasets.",
    options: [
      { id: "fbs_0", label: "No (≤ 120 mg/dL)", numericValue: 0, detail: "Encoded as 0" },
      { id: "fbs_1", label: "Yes (> 120 mg/dL)", numericValue: 1, detail: "Encoded as 1" },
    ],
  },
  {
    key: "Exercise angina",
    datasetColumn: "exang",
    label: "Exercise-Induced Angina",
    group: "Heart Test Information",
    unit: null,
    inputType: "categorical",
    datasetRange: "0 = No, 1 = Yes",
    description:
      "Whether chest discomfort (angina) occurred during exercise testing.",
    whatItMeasures:
      "Binary indicator of whether physical exertion triggered angina symptoms (1 = Yes, 0 = No).",
    whyIncluded:
      "Chest pain triggered during exercise stress testing is closely correlated with reduced coronary blood flow under exertion.",
    options: [
      { id: "exang_0", label: "No", numericValue: 0, detail: "Encoded as 0" },
      { id: "exang_1", label: "Yes", numericValue: 1, detail: "Encoded as 1" },
    ],
  },
  {
    key: "Slope of ST",
    datasetColumn: "slope",
    label: "Slope of Peak Exercise ST",
    group: "Heart Test Information",
    unit: null,
    inputType: "categorical",
    datasetRange: "1, 2, 3",
    description:
      "Direction of the ECG ST segment slope at peak exercise (Upsloping, Flat, or Downsloping).",
    whatItMeasures:
      "Shape of the ST segment during peak exercise: Upsloping (1), Flat (2), or Downsloping (3).",
    whyIncluded:
      "Flat or downsloping ST segments during peak exercise provide important diagnostic pattern information alongside ST depression.",
    options: [
      { id: "slope_1", label: "Upsloping (Code 1)", numericValue: 1, detail: "ST segment slopes upward" },
      { id: "slope_2", label: "Flat (Code 2)", numericValue: 2, detail: "ST segment remains horizontal" },
      { id: "slope_3", label: "Downsloping (Code 3)", numericValue: 3, detail: "ST segment slopes downward" },
    ],
  },
  {
    key: "Number of vessels fluro",
    datasetColumn: "ca",
    label: "Number of Major Vessels (Fluoroscopy)",
    group: "Heart Test Information",
    unit: "vessels",
    inputType: "categorical",
    datasetRange: "0, 1, 2, 3",
    description:
      "Count of major blood vessels (0 to 3) colored during fluoroscopy imaging.",
    whatItMeasures:
      "Number of major coronary vessels (0–3) visible with fluoroscopic dye.",
    whyIncluded:
      "The count of major vessels observed on fluoroscopy is one of the strongest predictors in the trained Logistic Regression model.",
    options: [
      { id: "ca_0", label: "0 Major Vessels", numericValue: 0, detail: "Encoded as 0" },
      { id: "ca_1", label: "1 Major Vessel", numericValue: 1, detail: "Encoded as 1" },
      { id: "ca_2", label: "2 Major Vessels", numericValue: 2, detail: "Encoded as 2" },
      { id: "ca_3", label: "3 Major Vessels", numericValue: 3, detail: "Encoded as 3" },
    ],
  },
  {
    key: "Thallium",
    datasetColumn: "thal",
    label: "Thallium Stress Test (Thal)",
    group: "Heart Test Information",
    unit: null,
    inputType: "categorical",
    datasetRange: "3, 6, 7",
    description:
      "Result of a thallium nuclear stress test measuring blood flow to the heart muscle.",
    whatItMeasures:
      "Myocardial perfusion scan result encoded as Normal (3), Fixed Defect (6), or Reversible Defect (7).",
    whyIncluded:
      "Thallium perfusion findings indicate whether blood flow to heart tissue is normal or shows fixed/reversible perfusion defects.",
    fullWidth: true,
    options: [
      { id: "thal_3", label: "Normal (Code 3)", numericValue: 3, detail: "Normal blood flow distribution" },
      { id: "thal_6", label: "Fixed Defect (Code 6)", numericValue: 6, detail: "Consistent perfusion defect at rest and stress" },
      { id: "thal_7", label: "Reversible Defect (Code 7)", numericValue: 7, detail: "Perfusion defect appearing during stress" },
    ],
  },
];

export const EMPTY_SELECTION_STATE = Object.fromEntries(
  FEATURE_DEFINITIONS.map((feature) => [feature.key, ""])
);

export const SAMPLE_PRESETS = {
  highRisk: {
    label: "Sample: High-Risk Profile",
    selections: {
      Age: "age_50_59",
      Sex: "sex_1",
      BP: "bp_140_159",
      Cholesterol: "chol_200_239",
      "Max HR": "hr_140_159",
      "ST depression": "op_31_plus",
      "Chest pain type": "cp_4",
      "EKG results": "ekg_0",
      "FBS over 120": "fbs_0",
      "Exercise angina": "exang_1",
      "Slope of ST": "slope_2",
      "Number of vessels fluro": "ca_2",
      Thallium: "thal_7",
    },
  },
  lowRisk: {
    label: "Sample: Low-Risk Profile",
    selections: {
      Age: "age_40_49",
      Sex: "sex_0",
      BP: "bp_120_129",
      Cholesterol: "chol_under_200",
      "Max HR": "hr_160_179",
      "ST depression": "op_0",
      "Chest pain type": "cp_1",
      "EKG results": "ekg_0",
      "FBS over 120": "fbs_0",
      "Exercise angina": "exang_0",
      "Slope of ST": "slope_1",
      "Number of vessels fluro": "ca_0",
      Thallium: "thal_3",
    },
  },
};

/**
 * Converts category option IDs into the exact ordered numerical payload
 * expected by POST /predict and the saved Scikit-learn Pipeline.
 */
export function buildNumericalPayload(selectedOptionIds) {
  const payload = {};
  for (const feature of FEATURE_DEFINITIONS) {
    const selectedId = selectedOptionIds[feature.key];
    const matchedOption = feature.options.find((opt) => opt.id === selectedId);
    if (!matchedOption) {
      throw new Error(`Please select an option for ${feature.label}.`);
    }
    payload[feature.key] = matchedOption.numericValue;
  }
  return payload;
}

/**
 * Exact evaluation comparison metrics from CE_2(FINAL) (1).ipynb (Cell 137)
 * evaluated on the 2,000-record test split (80/20 split, random_state=42).
 */
export const MODEL_COMPARISON_RESULTS = [
  {
    algorithm: "Logistic Regression",
    accuracy: "88.70%",
    precision: "88.71%",
    recall: "86.18%",
    f1Score: "87.43%",
    selected: true,
    notes: "StandardScaler + LogisticRegression(max_iter=1000) — Final selected model",
  },
  {
    algorithm: "Random Forest",
    accuracy: "88.25%",
    precision: "87.19%",
    recall: "86.51%",
    f1Score: "86.85%",
    selected: false,
    notes: "100 estimators, random_state=42",
  },
  {
    algorithm: "SVM",
    accuracy: "88.00%",
    precision: "87.63%",
    recall: "85.28%",
    f1Score: "86.44%",
    selected: false,
    notes: "StandardScaler + SVC(kernel='rbf', C=1.0)",
  },
  {
    algorithm: "Naive Bayes",
    accuracy: "87.05%",
    precision: "85.05%",
    recall: "86.29%",
    f1Score: "85.67%",
    selected: false,
    notes: "GaussianNB()",
  },
  {
    algorithm: "KNN",
    accuracy: "84.90%",
    precision: "83.24%",
    recall: "83.05%",
    f1Score: "83.15%",
    selected: false,
    notes: "StandardScaler + KNeighborsClassifier(n_neighbors=3)",
  },
  {
    algorithm: "Decision Tree",
    accuracy: "83.80%",
    precision: "78.28%",
    recall: "88.41%",
    f1Score: "83.04%",
    selected: false,
    notes: "DecisionTreeClassifier(criterion='gini', max_depth=4)",
  },
];

export const DATASET_SUMMARY = {
  fileName: "cleaned_heart_disease_dataset.csv",
  totalRecords: "10,000",
  trainingRecords: "8,000 (80%)",
  testingRecords: "2,000 (20%)",
  featureCount: 13,
  targetClasses: "Binary (0 = Absence: 5,517 | 1 = Presence: 4,483)",
  identifierExcluded: "patient_id",
};
