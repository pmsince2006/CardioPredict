import { useState } from "react";
import { motion } from "framer-motion";
import { HeartPulse, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import ResultCard from "./ResultCard";
import {
  EMPTY_SELECTION_STATE,
  FEATURE_DEFINITIONS,
  FEATURE_GROUPS,
  SAMPLE_PRESETS,
  buildNumericalPayload,
} from "../config/featuresConfig";

const groupAnimation = {
  hidden: { opacity: 0, y: 10 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: 0.12 + index * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const selectBaseClasses =
  "w-full truncate rounded-xl border border-[#EFE2E2] bg-[#FAF5F5]/65 px-3.5 py-2.5 text-[13.5px] text-[#2B0909] transition-colors focus:border-[#C42B1C] focus:bg-white focus:outline-none cardio-select appearance-none cursor-pointer";

export default function PredictionForm({
  onPredict,
  isLoading,
  result,
  error,
  onClearResult,
}) {
  const [selectedOptions, setSelectedOptions] = useState(EMPTY_SELECTION_STATE);
  const [validationError, setValidationError] = useState("");

  const handleChange = (featureKey, optionId) => {
    setSelectedOptions((prev) => ({ ...prev, [featureKey]: optionId }));
    if (validationError) setValidationError("");
  };

  const handleApplyPreset = (presetKey) => {
    const preset = SAMPLE_PRESETS[presetKey];
    if (!preset) return;
    setSelectedOptions(preset.selections);
    setValidationError("");
  };

  const handleReset = () => {
    setSelectedOptions(EMPTY_SELECTION_STATE);
    setValidationError("");
    onClearResult();
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    try {
      const numericalPayload = buildNumericalPayload(selectedOptions);
      setValidationError("");
      onPredict(numericalPayload);
    } catch (err) {
      setValidationError(
        err instanceof Error
          ? err.message
          : "Please select a category for all 13 input features."
      );
    }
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
            Select the category that best matches each health parameter.{" "}
            <Link
              to="/features"
              className="font-medium text-[#C42B1C] underline decoration-[#DFC7C7] underline-offset-4 hover:decoration-[#C42B1C]"
            >
              Read full feature guide
            </Link>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-[12px]">
          <button
            type="button"
            onClick={() => handleApplyPreset("highRisk")}
            className="font-medium text-[#6E3B3B] underline decoration-[#DFC7C7] underline-offset-4 transition-colors hover:text-[#C42B1C] hover:decoration-[#C42B1C]"
          >
            Sample: High
          </button>
          <span className="text-[#DFC7C7]" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => handleApplyPreset("lowRisk")}
            className="font-medium text-[#6E3B3B] underline decoration-[#DFC7C7] underline-offset-4 transition-colors hover:text-[#C42B1C] hover:decoration-[#C42B1C]"
          >
            Sample: Low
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

      {/* Category-Based Form */}
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-8">
        {FEATURE_GROUPS.map((groupName, groupIndex) => {
          const groupFields = FEATURE_DEFINITIONS.filter(
            (f) => f.group === groupName
          );
          return (
            <motion.fieldset
              key={groupName}
              custom={groupIndex}
              variants={groupAnimation}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              <legend className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#946262]">
                {groupName}
              </legend>

              <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                {groupFields.map((field) => {
                  const inputId = `field-${field.key.replace(/\s+/g, "-").toLowerCase()}`;
                  const descId = `${inputId}-desc`;
                  const isSelected = Boolean(selectedOptions[field.key]);

                  return (
                    <div
                      key={field.key}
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
                          <span className="text-[11px] text-[#946262]">
                            {field.unit}
                          </span>
                        )}
                      </div>

                      <select
                        id={inputId}
                        name={field.key}
                        aria-describedby={descId}
                        value={selectedOptions[field.key]}
                        onChange={(e) =>
                          handleChange(field.key, e.target.value)
                        }
                        required
                        className={`${selectBaseClasses} ${
                          !isSelected ? "text-[#946262]" : "text-[#2B0909]"
                        }`}
                      >
                        <option value="" disabled>
                          Select an option...
                        </option>
                        {field.options.map((option) => (
                          <option key={option.id} value={option.id}>
                            {option.label}
                          </option>
                        ))}
                      </select>

                      <p
                        id={descId}
                        className="mt-1.5 text-[12px] leading-relaxed text-[#6E3B3B]"
                      >
                        {field.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.fieldset>
          );
        })}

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

      {/* Same-page Prediction Result */}
      <ResultCard result={result} error={error} isLoading={isLoading} />
    </motion.section>
  );
}
