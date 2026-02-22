import { createPortal } from "react-dom";
import { userSymptomsData } from '../../data/pregnancy/userSymptomsData'

function SymptomInfoModal({ isOpen, onClose, symptomName, pregnancyWeek }) {
  if (!isOpen) return null;

  const symptomInfo = userSymptomsData[symptomName] || {
    percentage: 0,
    explanation: "Δεν υπάρχουν διαθέσιμα δεδομένα για αυτό το σύμπτωμα."
  };

  const modalContent = (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className="relative z-10 w-full max-w-lg rounded-3xl shadow-2xl p-6 sm:p-8 animate-fadeIn"
        style={{
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(10px)",
          maxHeight: "90vh",
        }}
      >
        <div className="flex justify-between items-center mb-6">
          <h3
            className="text-xl sm:text-2xl font-light"
            style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
          >
            {symptomName}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg transition-all hover:bg-gray-100"
            style={{ color: "#5A6B8C" }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          <div
            className="rounded-2xl p-6"
            style={{
              background: "linear-gradient(135deg, rgba(211, 223, 242, 0.3) 0%, rgba(211, 223, 242, 0.1) 100%)",
            }}
          >
            <div className="text-center mb-4">
              <div className="text-5xl font-bold mb-2" style={{ color: "#5A6B8C" }}>
                {symptomInfo.percentage}%
              </div>
              <p className="text-sm" style={{ color: "#5A6B8C" }}>
                των εγκύων στην εβδομάδα {pregnancyWeek} αναφέρουν αυτό το σύμπτωμα
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-3" style={{ color: "#4A5568" }}>
              Γιατί συμβαίνει;
            </h4>
            <p className="text-sm leading-relaxed" style={{ color: "#5A6B8C" }}>
              {symptomInfo.explanation}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
              color: "white",
            }}
          >
            Κλείσιμο
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

export default SymptomInfoModal;