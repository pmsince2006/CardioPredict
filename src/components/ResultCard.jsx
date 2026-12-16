import { AnimatePresence, motion } from "framer-motion";
import { Activity, AlertCircle } from "lucide-react";
import {
  PROBABILITY_CATEGORY_CONFIG,
  getProbabilityCategory,
} from "../config/featuresConfig";

function formatPercentage(probability) {
  if (typeof probability !== "number" || Number.isNaN(probability)) {
    return null;
  }
  const pct = probability <= 1 ? probability * 100 : probability;
  return Math.max(0, Math.min(100, pct));
}

export default function ResultCard({ result, error, isLoading }) {
  const hasOutput = Boolean(result || error);
  const probabilityPct = result ? formatPercentage(result.probability) : null;
  const categoryInfo = result
    ? getProbabilityCategory(result.probability)
    : null;

  return (
    <div className="mt-7 border-t border-[#EFE2E2] pt-6" aria-live="polite">
      <AnimatePresence mode="wait">
        {!hasOutput && !isLoading && (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-[#DFC7C7] bg-[#FAF5F5]/60 px-5 py-4"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#946262]">
                PREDICTION RESULT
              </p>
              <p className="mt-1 text-[13px] text-[#6E3B3B]">
                Select your health parameter categories above and submit to run
                the Logistic Regression model.
              </p>
            </div>
            <Activity className="h-5 w-5 shrink-0 text-[#DFC7C7]" />
          </motion.div>
        )}

        {isLoading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-[#EFE2E2] bg-[#FAF5F5] px-5 py-5"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C42B1C]">
              PREDICTION RESULT
            </p>
            <p className="mt-2 text-[14px] text-[#6E3B3B]">
              Running StandardScaler + Logistic Regression on your 13 selected
              inputs...
            </p>
          </motion.div>
        )}

        {!isLoading && error && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#F2C6C2] bg-[#FDF2F2] p-5"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C42B1C]" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C42B1C]">
                  PREDICTION SERVICE UNAVAILABLE
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#2B0909]">
                  {error}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {!isLoading && result && (
          <motion.div
            key={`result-${result.prediction}-${probabilityPct ?? "none"}`}
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`rounded-2xl border p-6 ${
              result.prediction === "Presence"
                ? "border-[#E9B5B0] bg-[#FDF2F2]"
                : "border-[#EFE2E2] bg-[#FAF5F5]"
            }`}
          >
            {/* Header & Category Badge */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#946262]">
                  PREDICTION RESULT
                </p>
                <p className="mt-1 text-[13.5px] font-medium text-[#6E3B3B]">
                  Predicted Class (Logistic Regression)
                </p>
              </div>

              {categoryInfo && (
                <div className="flex flex-col items-end gap-1">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11.5px] font-semibold ${
                      categoryInfo.label === "High"
                        ? "bg-[#C42B1C] text-white"
                        : categoryInfo.label === "Medium"
                          ? "border border-[#C42B1C] bg-white text-[#C42B1C]"
                          : "border border-[#DFC7C7] bg-white text-[#2B0909]"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        categoryInfo.label === "High"
                          ? "bg-white"
                          : "bg-[#C42B1C]"
                      }`}
                    />
                    {categoryInfo.label} Probability Category
                  </span>
                  <span className="text-[10.5px] text-[#946262]">
                    Project-defined band ({categoryInfo.rangeLabel})
                  </span>
                </div>
              )}
            </div>

            {/* Predicted Class & Percentage */}
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4">
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.08 }}
                className={`font-serif text-4xl font-semibold tracking-tight ${
                  result.prediction === "Presence"
                    ? "text-[#C42B1C]"
                    : "text-[#2B0909]"
                }`}
              >
                {result.prediction}
              </motion.p>

              {probabilityPct !== null && (
                <div className="text-right">
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#946262]">
                    Presence Probability
                  </p>
                  <p className="font-serif text-2xl font-semibold text-[#2B0909]">
                    {probabilityPct.toFixed(1)}%
                  </p>
                </div>
              )}
            </div>

            {/* Visual Probability Progress Bar */}
            {probabilityPct !== null && (
              <div className="mt-4">
                <div
                  role="progressbar"
                  aria-label="Estimated probability of Presence class"
                  aria-valuenow={Math.round(probabilityPct)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-2.5 w-full overflow-hidden rounded-full border border-[#EFE2E2] bg-white"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.max(probabilityPct, 1.5)}%` }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full ${
                      result.prediction === "Presence"
                        ? "bg-[#C42B1C]"
                        : "bg-[#6E3B3B]"
                    }`}
                  />
                </div>
                <div className="mt-1.5 flex justify-between text-[10.5px] text-[#946262]">
                  <span>0% (Absence)</span>
                  <span>
                    Low &lt; {Math.round(PROBABILITY_CATEGORY_CONFIG.lowMax * 100)}%
                  </span>
                  <span>
                    High ≥{" "}
                    {Math.round(PROBABILITY_CATEGORY_CONFIG.mediumMax * 100)}%
                  </span>
                  <span>100%</span>
                </div>
              </div>
            )}

            {/* Plain-English Explanation */}
            <div className="mt-4 space-y-2 border-t border-[#EFE2E2] pt-3.5 text-[13px] leading-relaxed text-[#2B0909]">
              <p>
                {result.prediction === "Presence" ? (
                  <>
                    Based on the selected inputs, the Logistic Regression model
                    classified this profile as <strong>Presence</strong> (above
                    the model&apos;s 50% decision threshold).{" "}
                    {categoryInfo?.description}
                  </>
                ) : (
                  <>
                    Based on the selected inputs, the Logistic Regression model
                    classified this profile as <strong>Absence</strong> (below
                    the model&apos;s 50% decision threshold).{" "}
                    {categoryInfo?.description}
                  </>
                )}
              </p>
              <p className="text-[12px] text-[#6E3B3B]">
                <strong>Disclaimer:</strong> This is an educational machine-learning
                project and not a medical diagnosis or substitute for
                professional medical advice. Project-defined probability
                categories (Low, Medium, High) are for academic demonstration
                only and are not medically validated risk levels.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
