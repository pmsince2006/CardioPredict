import { useState } from "react";
import { motion } from "framer-motion";
import { HeartPulse, RotateCcw } from "lucide-react";
import ResultCard from "./ResultCard";

const INITIAL_VALUES = {
  Age: "",
  Sex: "1",
  BP: "",
  Cholesterol: "",
  "Max HR": "",
  "ST depression": "",
  "Chest pain type": "1",
  "EKG results": "0",
  "FBS over 120": "0",
  "Exercise angina": "0",
  "Slope of ST": "1",
  "Number of vessels fluro": "0",
  Thallium: "3",
};

const SAMPLE_VALUES = {
  Age: "58",
  Sex: "1",
  "Chest pain type": "4",
  BP: "152",
  Cholesterol: "239",
  "FBS over 120": "0",
  "EKG results": "0",
  "Max HR": "158",
  "Exercise angina": "1",
  "ST depression": "3.6",
  "Slope of ST": "2",
  "Number of vessels fluro": "2",
  Thallium: "7",
};

const FORM_GROUPS = [
  {
    title: "Personal Information",
    fields: [
      {
        name: "Age",
        label: "Age",
        type: "number",
        placeholder: "e.g. 58",
        min: 1,
        max: 120,
        step: 1,
        unit: "yrs",
      },
      {
        name: "Sex",
        label: "Sex",
        type: "select",
        options: [
          { value: "1", label: "Male" },
          { value: "0", label: "Female" },
        ],
      },
    ],
  },
  {
    title: "Clinical Measurements",
    fields: [
      {
        name: "BP",
        label: "Resting Blood Pressure",
        type: "number",
        placeholder: "e.g. 152",
        min: 50,
        max: 260,
        step: 1,
        unit: "mm Hg",
      },
      {
        name: "Cholesterol",
        label: "Serum Cholesterol",
        type: "number",
        placeholder: "e.g. 239",
        min: 80,
        max: 650,
        step: 1,
        unit: "mg/dL",
      },
      {
        name: "Max HR",
        label: "Maximum Heart Rate",
        type: "number",
        placeholder: "e.g. 158",
        min: 40,
        max: 250,
        step: 1,
        unit: "bpm",
      },
      {
        name: "ST depression",
        label: "ST Depression",
        type: "number",
        placeholder: "e.g. 3.6",
        min: 0,
        max: 10,
        step: 0.1,
        helper: "Exercise-induced ST segment depression",
      },
    ],
  },
  {
    title: "Heart Test Information",
    fields: [
      {
        name: "Chest pain type",
        label: "Chest Pain Type",
        type: "select",
        options: [
          { value: "1", label: "Typical Angina" },
          { value: "2", label: "Atypical Angina" },
          { value: "3", label: "Non-anginal Pain" },
          { value: "4", label: "Asymptomatic" },
        ],
      },
      {
        name: "EKG results",
        label: "Resting EKG Results",
        type: "select",
        options: [
          { value: "0", label: "Normal" },
          { value: "1", label: "ST-T Wave Abnormality" },
          { value: "2", label: "Left Ventricular Hypertrophy" },
        ],
      },
      {
        name: "FBS over 120",
        label: "Fasting Blood Sugar > 120 mg/dL",
        type: "select",
        options: [
          { value: "0", label: "No (≤ 120 mg/dL)" },
          { value: "1", label: "Yes (> 120 mg/dL)" },
        ],
      },
      {
        name: "Exercise angina",
        label: "Exercise-Induced Angina",
        type: "select",
        options: [
          { value: "0", label: "No" },
          { value: "1", label: "Yes" },
        ],
      },
      {
        name: "Slope of ST",
        label: "Slope of Peak Exercise ST",
        type: "select",
        options: [
          { value: "1", label: "Upsloping" },
          { value: "2", label: "Flat" },
          { value: "3", label: "Downsloping" },
        ],
      },
      {
        name: "Number of vessels fluro",
        label: "Major Vessels Colored (Fluoroscopy)",
        type: "select",
        options: [
          { value: "0", label: "0 Vessels" },
          { value: "1", label: "1 Vessel" },
          { value: "2", label: "2 Vessels" },
          { value: "3", label: "3 Vessels" },
        ],
      },
      {
        name: "Thallium",
        label: "Thallium Stress Test",
        type: "select",
        fullWidth: true,
        options: [
          { value: "3", label: "Normal" },
          { value: "6", label: "Fixed Defect" },
          { value: "7", label: "Reversible Defect" },
        ],
      },
    ],
  },
];

const groupAnimation = {
  hidden: { opacity: 0, y: 10 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: 0.14 + index * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const inputBaseClasses =
  "w-full rounded-xl border border-[#EFE2E2] bg-[#FAF5F5]/65 px-3.5 py-2.5 text-[14px] text-[#2B0909] placeholder:text-[#946262]/70 transition-colors focus:border-[#C42B1C] focus:bg-white focus:outline-none";

export default function PredictionForm({
  onPredict,
  isLoading,
  result,
  error,
  onClearResult,
}) {
  const [formData, setFormData] = useState(INITIAL_VALUES);
  const [validationError, setValidationError] = useState("");

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError("");
  };

  const handleFillSample = () => {
    setFormData(SAMPLE_VALUES);
    setValidationError("");
  };

  const handleReset = () => {
    setFormData(INITIAL_VALUES);
    setValidationError("");
    onClearResult();
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const numericFields = ["Age", "BP", "Cholesterol", "Max HR", "ST depression"];
    for (const fieldName of numericFields) {
      const raw = formData[fieldName];
      const parsed = Number(raw);
      if (raw === "" || Number.isNaN(parsed) || !Number.isFinite(parsed)) {
        setValidationError(
          `Please enter a valid numeric value for ${fieldName}.`
        );
        return;
      }
    }

    const categoricalFields = [
      "Sex",
      "Chest pain type",
      "FBS over 120",
      "EKG results",
      "Exercise angina",
      "Slope of ST",
      "Number of vessels fluro",
      "Thallium",
    ];
    for (const fieldName of categoricalFields) {
      if (formData[fieldName] === "" || formData[fieldName] === undefined) {
        setValidationError(`Please select a value for ${fieldName}.`);
        return;
      }
    }

    const payload = {};
    for (const [key, value] of Object.entries(formData)) {
      payload[key] = Number(value);
    }

    setValidationError("");
    onPredict(payload);
  };

  return (
    <motion.section
      id="risk-assessment"
      aria-labelledby="assessment-heading"
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 rounded-[28px] border border-[#EFE2E2] bg-white p-6 shadow-[0_24px_60px_-20px_rgba(139,26,26,0.08)] sm:p-8 lg:p-9"
    >
      {/* Card Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFE2E2] pb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FDF2F2] text-[#C42B1C]">
              <HeartPulse className="h-4 w-4 stroke-[2]" />
            </span>
            <h2
              id="assessment-heading"
              className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C42B1C]"
            >
              HEART DISEASE RISK ASSESSMENT
            </h2>
          </div>
          <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#6E3B3B]">
            Enter the health parameters used by the prediction model.
          </p>
        </div>

        <div className="flex items-center gap-3 text-[12px]">
          <button
            type="button"
            onClick={handleFillSample}
            className="font-medium text-[#6E3B3B] underline decoration-[#DFC7C7] underline-offset-4 transition-colors hover:text-[#C42B1C] hover:decoration-[#C42B1C]"
          >
            Sample data
          </button>
          <span className="text-[#DFC7C7]" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 font-medium text-[#946262] transition-colors hover:text-[#2B0909]"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-7">
        {FORM_GROUPS.map((group, groupIndex) => (
          <motion.fieldset
            key={group.title}
            custom={groupIndex}
            variants={groupAnimation}
            initial="hidden"
            animate="visible"
            className="space-y-3.5"
          >
            <legend className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#946262]">
              {group.title}
            </legend>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {group.fields.map((field) => {
                const inputId = `field-${field.name.replace(/\s+/g, "-").toLowerCase()}`;
                return (
                  <div
                    key={field.name}
                    className={field.fullWidth ? "sm:col-span-2" : ""}
                  >
                    <div className="mb-1.5 flex items-baseline justify-between gap-2">
                      <label
                        htmlFor={inputId}
                        className="block text-[13px] font-medium text-[#2B0909]"
                      >
                        {field.label}
                      </label>
                      {field.unit && (
                        <span className="text-[11.5px] text-[#946262]">
                          {field.unit}
                        </span>
                      )}
                    </div>

                    {field.type === "select" ? (
                      <select
                        id={inputId}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={(e) =>
                          handleChange(field.name, e.target.value)
                        }
                        className={`${inputBaseClasses} cardio-select appearance-none cursor-pointer`}
                      >
                        {field.options.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={inputId}
                        name={field.name}
                        type="number"
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        placeholder={field.placeholder}
                        value={formData[field.name]}
                        onChange={(e) =>
                          handleChange(field.name, e.target.value)
                        }
                        required
                        className={inputBaseClasses}
                      />
                    )}

                    {field.helper && (
                      <p className="mt-1 text-[11.5px] text-[#946262]">
                        {field.helper}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.fieldset>
        ))}

        {validationError && (
          <p
            role="alert"
            className="rounded-xl border border-[#F2C6C2] bg-[#FDF2F2] px-4 py-2.5 text-[13px] text-[#A62114]"
          >
            {validationError}
          </p>
        )}

        {/* Submit CTA */}
        <div className="pt-1">
          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ scale: isLoading ? 1 : 1.01 }}
            whileTap={{ scale: isLoading ? 1 : 0.985 }}
            transition={{ duration: 0.15 }}
            className="w-full cursor-pointer rounded-xl bg-[#C42B1C] px-6 py-3.5 text-[14px] font-medium tracking-wide text-white transition-colors duration-200 hover:bg-[#A62114] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? "Analyzing..." : "Predict Heart Disease Risk"}
          </motion.button>
        </div>
      </form>

      {/* Prediction Result on the Same Page */}
      <ResultCard result={result} error={error} isLoading={isLoading} />
    </motion.section>
  );
}
