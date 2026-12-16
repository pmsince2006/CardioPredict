import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Prediction", end: true },
  { to: "/features", label: "Input Features", end: false },
  { to: "/health-activities", label: "Health Activities", end: false },
  { to: "/about", label: "About Project", end: false },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleStartAssessment = () => {
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById("risk-assessment")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else {
      document
        .getElementById("risk-assessment")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-[#EFE2E2]/80 bg-[#FDFBFA]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="CardioPredict Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C42B1C] text-white transition-transform duration-200 group-hover:scale-105">
            <Activity className="h-4 w-4 stroke-[2.2]" />
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight text-[#2B0909]">
            CardioPredict
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? "text-[#C42B1C] underline decoration-[#C42B1C]/60 underline-offset-8"
                    : "text-[#6E3B3B] hover:text-[#C42B1C]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleStartAssessment}
            className="hidden cursor-pointer rounded-full border border-[#DFC7C7] bg-white px-5 py-2 text-[13px] font-medium text-[#2B0909] transition-colors duration-200 hover:border-[#C42B1C] hover:text-[#C42B1C] sm:inline-flex"
          >
            Start Assessment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#EFE2E2] bg-white text-[#2B0909] transition-colors hover:border-[#C42B1C] hover:text-[#C42B1C] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile Navigation"
            className="overflow-hidden border-t border-[#EFE2E2] bg-white md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition-colors ${
                      isActive
                        ? "bg-[#FDF2F2] text-[#C42B1C]"
                        : "text-[#6E3B3B] hover:bg-[#FAF5F5] hover:text-[#2B0909]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={handleStartAssessment}
                className="mt-2 w-full cursor-pointer rounded-xl bg-[#C42B1C] px-4 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#A62114]"
              >
                Start Assessment
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
