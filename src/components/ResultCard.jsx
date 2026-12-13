import { AnimatePresence, motion } from "framer-motion";
import { Activity, AlertCircle } from "lucide-react";

export default function ResultCard({ result, error, isLoading }) {
  const hasOutput = Boolean(result || error);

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
                Submit the clinical parameters above to view the model output
                here.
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
              Sending 13 clinical parameters to the model endpoint...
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
            key={`result-${result.prediction}`}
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
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#946262]">
                  PREDICTION RESULT
                </p>
                <p className="mt-1 text-[13.5px] font-medium text-[#6E3B3B]">
                  Heart Disease Risk
                </p>
              </div>

              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11.5px] font-medium ${
                  result.prediction === "Presence"
                    ? "bg-[#C42B1C] text-white"
                    : "border border-[#DFC7C7] bg-white text-[#2B0909]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    result.prediction === "Presence"
                      ? "bg-white"
                      : "bg-[#C42B1C]"
                  }`}
                />
                Model Output
              </span>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className={`mt-3 font-serif text-4xl font-semibold tracking-tight ${
                result.prediction === "Presence"
                  ? "text-[#C42B1C]"
                  : "text-[#2B0909]"
              }`}
            >
              {result.prediction}
            </motion.p>

            {result.probability !== null && (
              <p className="mt-2 text-[13.5px] text-[#6E3B3B]">
                Estimated probability:{" "}
                <span className="font-medium text-[#2B0909]">
                  {result.probability <= 1
                    ? `${(result.probability * 100).toFixed(1)}%`
                    : `${result.probability.toFixed(1)}%`}
                </span>
              </p>
            )}

            <p className="mt-4 border-t border-[#EFE2E2] pt-3 text-[12px] leading-relaxed text-[#6E3B3B]">
              This output reflects the connected machine-learning model&apos;s
              classification for the submitted parameters and is not a clinical
              diagnosis.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
