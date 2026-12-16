import { Activity } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-[#EFE2E2] bg-[#FDFBFA] py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C42B1C] text-white">
              <Activity className="h-3.5 w-3.5 stroke-[2.2]" />
            </span>
            <span className="font-serif text-lg font-semibold text-[#2B0909]">
              CardioPredict
            </span>
          </Link>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-6 text-[13px] font-medium text-[#6E3B3B]"
          >
            <Link to="/" className="transition-colors hover:text-[#C42B1C]">
              Prediction
            </Link>
            <Link
              to="/features"
              className="transition-colors hover:text-[#C42B1C]"
            >
              Input Features
            </Link>
            <Link
              to="/health-activities"
              className="transition-colors hover:text-[#C42B1C]"
            >
              Health Activities
            </Link>
            <Link to="/about" className="transition-colors hover:text-[#C42B1C]">
              About Project
            </Link>
          </nav>
        </div>

        <p className="max-w-3xl border-t border-[#EFE2E2] pt-6 text-[12.5px] leading-relaxed text-[#6E3B3B]">
          This project is developed for academic and educational purposes. It is
          not intended to diagnose, treat, or replace professional medical
          advice.
        </p>
      </div>
    </footer>
  );
}
