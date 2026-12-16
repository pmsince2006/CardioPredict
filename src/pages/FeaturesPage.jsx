import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Layers } from "lucide-react";
import {
  FEATURE_DEFINITIONS,
  FEATURE_GROUPS,
} from "../config/featuresConfig";

export default function FeaturesPage() {
  const [activeGroup, setActiveGroup] = useState("All");

  const visibleFeatures =
    activeGroup === "All"
      ? FEATURE_DEFINITIONS
      : FEATURE_DEFINITIONS.filter((f) => f.group === activeGroup);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20 lg:px-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#EFE2E2] bg-white px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E3B3B]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C42B1C]" />
          INPUT FEATURE GUIDE
        </span>

        <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.06] tracking-tight text-[#2B0909] sm:text-5xl">
          Understanding the{" "}
          <span className="font-semibold italic text-[#C42B1C]">
            13 Input Features.
          </span>
        </h1>

        <p className="mt-5 text-[15.5px] leading-relaxed text-[#6E3B3B]">
          Every prediction is computed from 13 health parameters used during
          model training. Below is a plain-language guide to what each parameter
          measures, its categories or dataset range, and why it is included.
        </p>
      </motion.div>

      {/* Group Filter Pills */}
      <div className="mt-10 flex flex-wrap items-center gap-2.5 border-b border-[#EFE2E2] pb-6">
        {["All", ...FEATURE_GROUPS].map((group) => {
          const isActive = activeGroup === group;
          return (
            <button
              key={group}
              type="button"
              onClick={() => setActiveGroup(group)}
              className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                isActive
                  ? "bg-[#C42B1C] text-white"
                  : "border border-[#EFE2E2] bg-white text-[#6E3B3B] hover:border-[#C42B1C] hover:text-[#C42B1C]"
              }`}
            >
              {group === "All"
                ? `All Features (${FEATURE_DEFINITIONS.length})`
                : group}
            </button>
          );
        })}
      </div>

      {/* Feature Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {visibleFeatures.map((feature, index) => (
          <motion.article
            key={feature.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: Math.min(index * 0.04, 0.3),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-between rounded-[24px] border border-[#EFE2E2] bg-white p-6 shadow-[0_14px_40px_-24px_rgba(139,26,26,0.08)] sm:p-7"
          >
            <div>
              {/* Card Top Metadata */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EFE2E2] pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C42B1C]">
                    {feature.group}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#2B0909]">
                    {feature.label}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#EFE2E2] bg-[#FAF5F5] px-2.5 py-1 text-[11px] font-medium text-[#6E3B3B]">
                    Column: {feature.datasetColumn}
                  </span>
                  {feature.unit && (
                    <span className="rounded-full bg-[#FDF2F2] px-2.5 py-1 text-[11px] font-medium text-[#C42B1C]">
                      Unit: {feature.unit}
                    </span>
                  )}
                </div>
              </div>

              {/* Simple Definition & What it Measures */}
              <div className="mt-4 space-y-3 text-[13.5px] leading-relaxed text-[#2B0909]">
                <p>{feature.description}</p>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#946262]">
                    What It Measures
                  </p>
                  <p className="mt-1 text-[#6E3B3B]">
                    {feature.whatItMeasures}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#946262]">
                    Why Included in the Model
                  </p>
                  <p className="mt-1 text-[#6E3B3B]">{feature.whyIncluded}</p>
                </div>
              </div>
            </div>

            {/* Possible Categories / Values */}
            <div className="mt-5 border-t border-[#EFE2E2] pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#946262]">
                  <Layers className="h-3.5 w-3.5 text-[#C42B1C]" />
                  {feature.inputType === "continuous-range"
                    ? "Form Ranges & Training Medians"
                    : "Dataset Categories & Encodings"}
                </p>
                <span className="text-[11px] text-[#946262]">
                  {feature.datasetRange}
                </span>
              </div>

              <ul className="mt-2.5 flex flex-wrap gap-2">
                {feature.options.map((opt) => (
                  <li
                    key={opt.id}
                    className="rounded-lg border border-[#EFE2E2] bg-[#FAF5F5]/75 px-2.5 py-1.5 text-[12px] text-[#2B0909]"
                  >
                    <span className="font-medium">{opt.label}</span>
                    <span className="ml-1.5 text-[#946262]">
                      → {opt.numericValue}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>

      {/* CTA back to Assessment */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-[24px] border border-[#EFE2E2] bg-white p-7">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#2B0909]">
            Ready to test these parameters?
          </h2>
          <p className="mt-1 text-[14px] text-[#6E3B3B]">
            Return to the prediction form to select your categories and view the
            Logistic Regression output.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#C42B1C] px-5 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-[#A62114]"
        >
          Go to Prediction Form
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
