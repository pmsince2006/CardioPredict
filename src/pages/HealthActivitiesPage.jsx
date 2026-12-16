import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Activity,
  AlertCircle,
  Apple,
  ArrowRight,
  Ban,
  HeartPulse,
  Moon,
  Scale,
  Stethoscope,
  Wind,
} from "lucide-react";

const HEALTH_ACTIVITIES = [
  {
    icon: Activity,
    title: "Regular Physical Activity",
    category: "Daily Movement",
    description:
      "Consistent moderate aerobic activity—such as brisk walking, cycling, or swimming—supports cardiovascular endurance, circulation, and healthy resting heart rate patterns.",
    tip: "Aim for steady, sustainable weekly movement tailored to your current fitness level.",
  },
  {
    icon: Apple,
    title: "Balanced Nutrition",
    category: "Dietary Habits",
    description:
      "Emphasize vegetables, fruits, whole grains, legumes, and unsaturated fats while moderating excess sodium, added sugars, and heavily processed foods.",
    tip: "Balanced meal patterns help support healthy blood lipid and glucose levels.",
  },
  {
    icon: Scale,
    title: "Maintaining a Healthy Weight",
    category: "Metabolic Balance",
    description:
      "Keeping body weight in a healthy range reduces sustained mechanical strain on the heart and supports healthier blood pressure and metabolic markers.",
    tip: "Gradual, long-term lifestyle consistency is more sustainable than short-term diets.",
  },
  {
    icon: Moon,
    title: "Consistent Sleep Habits",
    category: "Rest & Recovery",
    description:
      "Adequate, regular sleep allows blood pressure and heart rate to dip naturally overnight and supports overall cardiovascular recovery.",
    tip: "Keep consistent sleep and wake times to support daily circadian rhythm.",
  },
  {
    icon: Wind,
    title: "Stress Management",
    category: "Mental Wellbeing",
    description:
      "Chronic stress can elevate stress hormones and contribute to higher blood pressure. Relaxation practices, light exercise, and downtime help moderate daily strain.",
    tip: "Structured breathing exercises, walking breaks, or mindfulness can ease tension.",
  },
  {
    icon: Ban,
    title: "Avoiding Tobacco & Smoking",
    category: "Risk Reduction",
    description:
      "Avoiding cigarettes and tobacco exposure protects blood vessel linings, supports oxygen delivery, and lowers long-term strain on the cardiovascular system.",
    tip: "Avoiding both active smoking and secondhand smoke benefits vascular health.",
  },
  {
    icon: Stethoscope,
    title: "Regular Health Checkups",
    category: "Preventive Care",
    description:
      "Routine visits with a qualified clinician help track changes over time and catch emerging risk factors before symptoms become severe.",
    tip: "Share family history and lifestyle updates during annual preventive checkups.",
  },
  {
    icon: HeartPulse,
    title: "Monitoring Blood Pressure & Cholesterol",
    category: "Biomarker Tracking",
    description:
      "Periodic screening of resting blood pressure, serum cholesterol, and fasting blood sugar helps you and your doctor understand key clinical numbers.",
    tip: "Keep a simple log of lab readings and blood pressure measurements over time.",
  },
];

export default function HealthActivitiesPage() {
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
          GENERAL HEART WELLNESS
        </span>

        <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.06] tracking-tight text-[#2B0909] sm:text-5xl">
          Health Improvement{" "}
          <span className="font-semibold italic text-[#C42B1C]">
            Activities.
          </span>
        </h1>

        <p className="mt-5 text-[15.5px] leading-relaxed text-[#6E3B3B]">
          General, evidence-informed lifestyle habits associated with supporting
          cardiovascular health. These recommendations are educational and do
          not guarantee prevention or reverse an existing heart condition.
        </p>
      </motion.div>

      {/* Medical Consultation Disclaimer */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08 }}
        className="mt-9 flex items-start gap-3.5 rounded-2xl border border-[#E9B5B0] bg-[#FDF2F2] p-5"
      >
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C42B1C]" />
        <p className="text-[13.5px] leading-relaxed text-[#2B0909]">
          <strong>Important Notice:</strong> If you have existing heart or
          medical conditions, or experience symptoms such as chest discomfort,
          shortness of breath, or dizziness, consult a qualified healthcare
          professional before starting or changing any exercise or health
          routine.
        </p>
      </motion.div>

      {/* Activity Cards Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {HEALTH_ACTIVITIES.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: Math.min(index * 0.05, 0.35),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[24px] border border-[#EFE2E2] bg-white p-6 shadow-[0_14px_40px_-24px_rgba(139,26,26,0.08)] sm:p-7"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FDF2F2] text-[#C42B1C]">
                  <IconComponent className="h-5 w-5 stroke-[1.9]" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#946262]">
                    {item.category}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#2B0909]">
                    {item.title}
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-[14px] leading-relaxed text-[#6E3B3B]">
                {item.description}
              </p>

              <p className="mt-4 border-t border-[#EFE2E2] pt-3.5 text-[12.5px] font-medium text-[#2B0909]">
                Practical focus:{" "}
                <span className="font-normal text-[#6E3B3B]">{item.tip}</span>
              </p>
            </motion.article>
          );
        })}
      </div>

      {/* Bottom Link */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-[24px] border border-[#EFE2E2] bg-white p-7">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#2B0909]">
            Explore the Machine Learning Model
          </h2>
          <p className="mt-1 text-[14px] text-[#6E3B3B]">
            Run the interactive assessment or review how the six classification
            models were evaluated.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/about"
            className="rounded-xl border border-[#DFC7C7] bg-white px-5 py-3 text-[13.5px] font-medium text-[#2B0909] transition-colors hover:border-[#C42B1C] hover:text-[#C42B1C]"
          >
            About the Project
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C42B1C] px-5 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-[#A62114]"
          >
            Go to Prediction
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
