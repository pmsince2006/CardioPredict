import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MODEL_COMPARISON_RESULTS } from "../config/featuresConfig";

const SELECTED_MODEL = MODEL_COMPARISON_RESULTS.find((m) => m.selected);

const FINAL_MODEL_METRICS = [
  { label: "Accuracy", value: SELECTED_MODEL.accuracy },
  { label: "Precision", value: SELECTED_MODEL.precision },
  { label: "Recall", value: SELECTED_MODEL.recall },
  { label: "F1 Score", value: SELECTED_MODEL.f1Score },
];

export default function ModelInfo() {
  return (
    <section
      id="model"
      aria-labelledby="model-heading"
      className="scroll-mt-24 border-t border-[#EFE2E2] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C42B1C]">
              AIML METHODOLOGY
            </p>
            <h2
              id="model-heading"
              className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-[#2B0909] sm:text-4xl"
            >
              Built Through Model Evaluation
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#6E3B3B]">
              Six classification algorithms were trained and evaluated on the
              13-feature heart disease dataset. Logistic Regression achieved the
              highest accuracy, precision, and F1 score and powers live
              predictions on this page.
            </p>
            <Link
              to="/about"
              className="mt-5 inline-block text-[13.5px] font-medium text-[#C42B1C] underline decoration-[#DFC7C7] underline-offset-4 transition-colors hover:decoration-[#C42B1C]"
            >
              View full model comparison & dataset details →
            </Link>
          </div>

          <div className="space-y-8 lg:col-span-7 lg:pl-8">
            {/* Final Selected Model & Metrics */}
            <div className="rounded-2xl border border-[#EFE2E2] bg-[#FAF5F5]/70 p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFE2E2] pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#946262]">
                    Final Model
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold text-[#C42B1C]">
                    Logistic Regression
                  </p>
                </div>
                <span className="text-[12px] text-[#6E3B3B]">
                  StandardScaler + LogisticRegression
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {FINAL_MODEL_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-[11.5px] text-[#946262]">
                      {metric.label}
                    </dt>
                    <dd className="mt-0.5 font-serif text-xl font-semibold text-[#2B0909]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Evaluated Algorithms */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#946262]">
                Algorithms Evaluated
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[#EFE2E2] pt-5 sm:grid-cols-3">
                {MODEL_COMPARISON_RESULTS.map((item) => (
                  <li
                    key={item.algorithm}
                    className={`flex items-center gap-2.5 text-[14px] ${
                      item.selected
                        ? "font-semibold text-[#C42B1C]"
                        : "font-medium text-[#2B0909]"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C42B1C]" />
                    <span>{item.algorithm}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
