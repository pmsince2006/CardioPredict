import { motion } from "framer-motion";
import { Activity } from "lucide-react";

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-[#EFE2E2]/80 bg-[#FDFBFA]/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="CardioPredict Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C42B1C] text-white transition-transform duration-200 group-hover:scale-105">
            <Activity className="h-4 w-4 stroke-[2.2]" />
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight text-[#2B0909]">
            CardioPredict
          </span>
        </a>

        {/* Single-page smooth scroll navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <a
            href="#how-it-works"
            className="text-[13.5px] font-medium text-[#6E3B3B] transition-colors hover:text-[#C42B1C]"
          >
            How It Works
          </a>
          <a
            href="#risk-assessment"
            className="text-[13.5px] font-medium text-[#6E3B3B] transition-colors hover:text-[#C42B1C]"
          >
            Risk Assessment
          </a>
          <a
            href="#model"
            className="text-[13.5px] font-medium text-[#6E3B3B] transition-colors hover:text-[#C42B1C]"
          >
            Model
          </a>
        </nav>

        {/* Outlined CTA */}
        <a
          href="#risk-assessment"
          className="rounded-full border border-[#DFC7C7] bg-white px-5 py-2 text-[13px] font-medium text-[#2B0909] transition-colors duration-200 hover:border-[#C42B1C] hover:text-[#C42B1C]"
        >
          Start Assessment
        </a>
      </div>
    </motion.header>
  );
}
