import { Activity } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#EFE2E2] bg-[#FDFBFA] py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C42B1C] text-white">
            <Activity className="h-3.5 w-3.5 stroke-[2.2]" />
          </span>
          <span className="font-serif text-lg font-semibold text-[#2B0909]">
            CardioPredict
          </span>
        </div>

        <p className="max-w-2xl text-[12.5px] leading-relaxed text-[#6E3B3B]">
          This project is developed for academic and educational purposes. It is
          not intended to diagnose, treat, or replace professional medical
          advice.
        </p>
      </div>
    </footer>
  );
}
