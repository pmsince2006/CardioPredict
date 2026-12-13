import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PredictionForm from "./components/PredictionForm";
import HowItWorks from "./components/HowItWorks";
import ModelInfo from "./components/ModelInfo";
import Footer from "./components/Footer";
import { predictHeartDisease } from "./services/predictionApi";

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handlePredict = async (inputData) => {
    setIsLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await predictHeartDisease(inputData);
      setResult(response);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while contacting the prediction service."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearResult = () => {
    setResult(null);
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#FDFBFA] text-[#2B0909]">
      <Navbar />

      <main>
        {/* Two-column editorial Hero + Prediction Form */}
        <section className="mx-auto max-w-6xl px-6 pt-12 pb-16 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Hero />
            </div>
            <div className="lg:col-span-7">
              <PredictionForm
                onPredict={handlePredict}
                isLoading={isLoading}
                result={result}
                error={error}
                onClearResult={handleClearResult}
              />
            </div>
          </div>

          {/* Subtle editorial ECG hairline motif inspired by the reference */}
          <div className="mt-16 flex justify-end" aria-hidden="true">
            <svg
              viewBox="0 0 640 40"
              fill="none"
              className="h-8 w-full max-w-xl text-[#DFC7C7]"
            >
              <path
                d="M0 22H165L173 22L179 13L186 33L193 5L200 28L206 22H315L321 15L328 31L335 7L342 27L348 22H465L471 15L478 30L485 9L492 26L498 22H640"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </section>

        <HowItWorks />
        <ModelInfo />
      </main>

      <Footer />
    </div>
  );
}
