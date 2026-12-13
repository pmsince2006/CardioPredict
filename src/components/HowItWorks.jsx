import { motion } from "framer-motion";

const STEPS = [
  {
    number: "01",
    title: "Enter Health Data",
    description:
      "Provide the 13 demographic, clinical, and cardiac test parameters.",
  },
  {
    number: "02",
    title: "Machine Learning Model",
    description:
      "Structured JSON features are sent to the trained Python model endpoint.",
  },
  {
    number: "03",
    title: "Risk Prediction",
    description:
      "The selected classifier evaluates the clinical inputs against learned patterns.",
  },
  {
    number: "04",
    title: "View Result",
    description:
      "Review the returned Presence or Absence output immediately on this page.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-24 border-t border-[#EFE2E2] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C42B1C]">
            WORKFLOW
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-[#2B0909] sm:text-4xl"
          >
            How It Works
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-t border-[#DFC7C7] pt-5"
            >
              <span className="font-serif text-2xl font-semibold text-[#C42B1C]">
                {step.number}
              </span>
              <h3 className="mt-3 text-[15px] font-semibold text-[#2B0909]">
                {step.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#6E3B3B]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
