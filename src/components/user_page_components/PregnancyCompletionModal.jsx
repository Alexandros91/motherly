import { useState } from "react";

function PregnancyCompletionModal({ onConfirm, onClose }) {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleOutcome = async (positiveOutcome) => {
    setIsLoading(true);
    await onConfirm(positiveOutcome);
    setIsLoading(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.3)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="rounded-3xl shadow-2xl p-8 max-w-md w-full animate-fadeIn"
        style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)" }}
      >
        {step === 1 && (
          <>
            <div className="text-center mb-6">
              <span className="text-5xl">🌸</span>
              <h2 className="text-2xl font-light mt-4 mb-2" style={{ color: "#4A5568" }}>
                Ολοκλήρωση Εγκυμοσύνης
              </h2>
              <p className="text-base leading-relaxed" style={{ color: "#5A6B8C" }}>
                Ολοκληρώθηκε η εγκυμοσύνη σου;
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 py-3 rounded-2xl font-medium transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                  color: "white",
                }}
              >
                Ναι, συνέχεια
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-2xl font-medium transition-all duration-300"
                style={{ background: "rgba(211,223,242,0.4)", color: "#5A6B8C" }}
              >
                Όχι, πίσω
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="text-center mb-6">
              <span className="text-5xl">💛</span>
              <h2 className="text-2xl font-light mt-4 mb-2" style={{ color: "#4A5568" }}>
                Ποια ήταν η έκβαση του τοκετού;
              </h2>
              <p className="text-base leading-relaxed" style={{ color: "#5A6B8C" }}>
                Η ομάδα του Motherly ελπίζει να πήγαν όλα καλά!
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => handleOutcome(true)}
                disabled={isLoading}
                className="w-full py-4 rounded-2xl font-medium transition-all duration-300 text-left px-6"
                style={{
                  background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                  color: "white",
                }}
              >
                Χαρούμενη έκβαση — Καλωσήρθες, μαμά!
              </button>
              <button
                onClick={() => handleOutcome(false)}
                disabled={isLoading}
                className="w-full py-4 rounded-2xl font-medium transition-all duration-300 text-left px-6"
                style={{ background: "rgba(211,223,242,0.5)", color: "#5A6B8C" }}
              >
                Δύσκολη περίοδος — Είμαστε εδώ για σένα
              </button>
              <button
                onClick={() => setStep(1)}
                className="w-full py-2 text-sm"
                style={{ color: "#7B8AAA" }}
              >
                ← Πίσω
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default PregnancyCompletionModal;