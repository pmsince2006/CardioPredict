import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  DATASET_SUMMARY,
  FEATURE_DEFINITIONS,
  MODEL_COMPARISON_RESULTS,
  PREDICTION_FEATURE_ORDER,
} from "../config/featuresConfig";

const ORDERED_FEATURES = PREDICTION_FEATURE_ORDER.map((key) =>
  FEATURE_DEFINITIONS.find((feature) => feature.key === key)
).filter(Boolean);

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#EFE2E2] bg-white px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E3B3B]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C42B1C]" />
          ACADEMIC AIML PROJECT
        </span>

        <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.06] tracking-tight text-[#2B0909] sm:text-5xl">
          About{" "}
          <span className="font-semibold italic text-[#C42B1C]">
            CardioPredict.
          </span>
        </h1>

        <p className="mt-5 text-[15.5px] leading-relaxed text-[#6E3B3B]">
          CardioPredict is a college Artificial Intelligence &amp; Machine
          Learning (AIML) project that demonstrates binary classification of
          heart disease presence or absence using a trained Scikit-learn
          Logistic Regression pipeline served through a local Flask API and
          React interface.
        </p>
      </motion.div>

      {/* Objective + Dataset Overview */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="rounded-[24px] border border-[#EFE2E2] bg-white p-7 lg:col-span-6"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C42B1C]">
            PROJECT OBJECTIVE
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#2B0909]">
            Heart Disease Prediction via Supervised ML
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#6E3B3B]">
            The objective of this project is to train, evaluate, and compare six
            supervised binary classification algorithms on clinical heart-health
            attributes and expose the best-performing model through an
            accessible web demonstration layer.
          </p>
          <ul className="mt-5 space-y-2.5 border-t border-[#EFE2E2] pt-4 text-[13.5px] text-[#2B0909]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C42B1C]" />
              <span>
                Preprocessing uses <code>StandardScaler</code> fitted solely on
                the 80% training split to standardize feature scales.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C42B1C]" />
              <span>
                The serialized pipeline (<code>final_model.pkl</code>) runs live
                inference via <code>POST /predict</code> without retraining.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C42B1C]" />
              <span>
                Outputs both predicted class (<code>Presence</code> /{" "}
                <code>Absence</code>) and calibrated class probability from{" "}
                <code>predict_proba()</code>.
              </span>
            </li>
          </ul>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-[24px] border border-[#EFE2E2] bg-white p-7 lg:col-span-6"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C42B1C]">
            DATASET OVERVIEW
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#2B0909]">
            Structured Clinical Dataset
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#6E3B3B]">
            Trained and evaluated on{" "}
            <code className="rounded bg-[#FAF5F5] px-1.5 py-0.5 text-[12.5px] text-[#2B0909]">
              {DATASET_SUMMARY.fileName}
            </code>{" "}
            after removing the identifier column (
            <code>{DATASET_SUMMARY.identifierExcluded}</code>) and separating
            the binary target.
          </p>

          <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[#EFE2E2] pt-5">
            <div>
              <dt className="text-[11.5px] text-[#946262]">Total Records</dt>
              <dd className="mt-0.5 font-serif text-2xl font-semibold text-[#2B0909]">
                {DATASET_SUMMARY.totalRecords}
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] text-[#946262]">Input Features</dt>
              <dd className="mt-0.5 font-serif text-2xl font-semibold text-[#2B0909]">
                {DATASET_SUMMARY.featureCount}
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] text-[#946262]">
                Train / Test Split
              </dt>
              <dd className="mt-0.5 text-[13.5px] font-medium text-[#2B0909]">
                {DATASET_SUMMARY.trainingRecords} /{" "}
                {DATASET_SUMMARY.testingRecords}
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] text-[#946262]">
                Target Distribution
              </dt>
              <dd className="mt-0.5 text-[13px] font-medium text-[#2B0909]">
                {DATASET_SUMMARY.targetClasses}
              </dd>
            </div>
          </dl>
        </motion.section>
      </div>

      {/* Model Comparison Table */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.14 }}
        className="mt-10 rounded-[24px] border border-[#EFE2E2] bg-white p-7 sm:p-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C42B1C]">
              MODEL EVALUATION RESULTS
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#2B0909]">
              Six Classification Algorithms Compared
            </h2>
          </div>
          <span className="rounded-full bg-[#FDF2F2] px-3.5 py-1.5 text-[12px] font-semibold text-[#C42B1C]">
            Selected Final Model: Logistic Regression
          </span>
        </div>

        <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-[#6E3B3B]">
          <strong>Why Logistic Regression was selected:</strong> Across the
          2,000-sample evaluation split in our Google Colab notebook,{" "}
          <strong>Logistic Regression</strong> achieved the highest Accuracy (
          <strong>88.70%</strong>), highest Precision (<strong>88.71%</strong>
          ), and highest F1 Score (<strong>87.43%</strong>), while maintaining a
          strong Recall of <strong>86.18%</strong>.
        </p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#DFC7C7] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#946262]">
                <th className="py-3 pr-4">Algorithm</th>
                <th className="px-4 py-3 text-right">Accuracy</th>
                <th className="px-4 py-3 text-right">Precision</th>
                <th className="px-4 py-3 text-right">Recall</th>
                <th className="pl-4 py-3 text-right">F1 Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE2E2]">
              {MODEL_COMPARISON_RESULTS.map((row) => (
                <tr
                  key={row.algorithm}
                  className={
                    row.selected
                      ? "bg-[#FDF2F2] font-semibold text-[#2B0909]"
                      : "text-[#2B0909]"
                  }
                >
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          row.selected ? "bg-[#C42B1C]" : "bg-[#DFC7C7]"
                        }`}
                      />
                      <span className={row.selected ? "text-[#C42B1C]" : ""}>
                        {row.algorithm}
                      </span>
                      {row.selected && (
                        <span className="rounded-full bg-[#C42B1C] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                          Selected
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 pl-4.5 text-[11.5px] font-normal text-[#6E3B3B]">
                      {row.notes}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 text-right">{row.accuracy}</td>
                  <td className="px-4 py-3.5 text-right">{row.precision}</td>
                  <td className="px-4 py-3.5 text-right">{row.recall}</td>
                  <td className="pl-4 py-3.5 text-right">{row.f1Score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* 13 Features Summary */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.18 }}
        className="mt-10 rounded-[24px] border border-[#EFE2E2] bg-white p-7 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C42B1C]">
              MODEL INPUTS
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#2B0909]">
              The 13 Features in Exact Pipeline Order
            </h2>
          </div>
          <Link
            to="/features"
            className="text-[13px] font-medium text-[#C42B1C] underline decoration-[#DFC7C7] underline-offset-4 hover:decoration-[#C42B1C]"
          >
            Read detailed guide →
          </Link>
        </div>

        <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ORDERED_FEATURES.map((feature, idx) => (
            <li
              key={feature.key}
              className="flex items-center justify-between rounded-xl border border-[#EFE2E2] bg-[#FAF5F5]/65 px-4 py-2.5 text-[13px]"
            >
              <span className="font-medium text-[#2B0909]">
                <span className="mr-2 font-serif text-[#C42B1C]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {feature.label}
              </span>
              <code className="text-[11.5px] text-[#6E3B3B]">
                {feature.datasetColumn}
              </code>
            </li>
          ))}
        </ol>
      </motion.section>

      {/* Bottom CTA */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-[24px] border border-[#EFE2E2] bg-white p-7">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#2B0909]">
            Try the Live Prediction Model
          </h2>
          <p className="mt-1 text-[14px] text-[#6E3B3B]">
            Test different combinations of clinical categories using the saved
            Logistic Regression pipeline.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#C42B1C] px-5 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-[#A62114]"
        >
          Open Prediction Form
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
