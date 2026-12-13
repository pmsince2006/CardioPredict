import { motion } from "framer-motion";

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const SUPPORTING_POINTS = [
  "ML-based prediction",
  "Multiple classification models evaluated",
  "Academic AIML project",
];

export default function Hero() {
  return (
    <motion.div
      variants={heroContainer}
      initial="hidden"
      animate="visible"
      className="lg:sticky lg:top-28 lg:pt-4"
    >
      {/* Eyebrow pill */}
      <motion.div variants={heroItem}>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#EFE2E2] bg-white px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E3B3B]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C42B1C]" />
          MACHINE LEARNING • HEART HEALTH
        </span>
      </motion.div>

      {/* Editorial serif heading */}
      <motion.h1
        variants={heroItem}
        className="mt-7 font-serif text-[2.85rem] font-medium leading-[1.04] tracking-[-0.02em] text-[#2B0909] sm:text-[3.5rem] lg:text-[3.75rem]"
      >
        <span className="whitespace-nowrap">Understand Your</span>
        <br />
        Heart Disease{" "}
        <span className="font-semibold italic text-[#C42B1C]">Risk.</span>
      </motion.h1>

      {/* Concise description */}
      <motion.p
        variants={heroItem}
        className="mt-6 max-w-md text-[15.5px] leading-relaxed text-[#6E3B3B]"
      >
        Enter the required health parameters and use our machine-learning model
        to estimate the presence or absence of heart disease.
      </motion.p>

      {/* Subtle supporting points */}
      <motion.ul
        variants={heroItem}
        className="mt-8 space-y-2.5 border-t border-[#EFE2E2] pt-6"
      >
        {SUPPORTING_POINTS.map((point) => (
          <li
            key={point}
            className="flex items-center gap-3 text-[13.5px] text-[#6E3B3B]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C42B1C]" />
            <span>{point}</span>
          </li>
        ))}
      </motion.ul>

      {/* Subtle hero anchor CTA for mobile/quick scroll */}
      <motion.div variants={heroItem} className="mt-8 lg:hidden">
        <a
          href="#risk-assessment"
          className="inline-flex items-center justify-center rounded-xl bg-[#C42B1C] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#A62114]"
        >
          Go to Risk Assessment
        </a>
      </motion.div>
    </motion.div>
  );
}
