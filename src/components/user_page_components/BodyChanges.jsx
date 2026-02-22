import { useState } from "react";

function BodyChanges({ currentWeek, weekData }) {
  const [symptomsOpen, setSymptomsOpen] = useState(false);

  return (
    <div
      className="rounded-3xl shadow-xl p-6 sm:p-8 animate-fadeIn"
      style={{
        background: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(10px)",
      }}
    >
      <h2
        className="text-2xl font-light mb-6"
        style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
      >
        Αλλαγές στο Σώμα σου - {currentWeek}η εβδομάδα
      </h2>

      {weekData?.motherChanges ? (
        <div className="space-y-6">
          <div
            className="rounded-2xl p-6"
            style={{ background: "linear-gradient(135deg, #F6DCE7 0%, #E8B4C8 100%)" }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ color: "#4A5568" }}
                >
                  Το σώμα σου αυτή την εβδομάδα
                </h3>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "#5A6B8C" }}
                >
                  {weekData.motherChanges.bodyDescription}
                </p>
              </div>
            </div>
          </div>

          {weekData.motherChanges.commonSymptoms && weekData.motherChanges.commonSymptoms.length > 0 && (
            <div>
              <button
                type="button"
                onClick={() => setSymptomsOpen((prev) => !prev)}
                className="w-full flex items-center justify-between mb-4"
              >
                <h3
                  className="text-xl font-semibold flex items-center gap-2"
                  style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
                >
                  Συνηθισμένα Συμπτώματα
                </h3>
                <svg
                  className="w-5 h-5 transition-transform duration-300"
                  style={{
                    color: "#5A6B8C",
                    transform: symptomsOpen ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {symptomsOpen && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {weekData.motherChanges.commonSymptoms.map((symptom, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-xl"
                      style={{ background: "rgba(216, 208, 240, 0.3)" }}
                    >
                      <span className="text-sm" style={{ color: "#5A6B8C" }}>
                        {symptom}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            {weekData.motherChanges.normalSymptoms && weekData.motherChanges.normalSymptoms.length > 0 && (
              <div
                className="rounded-2xl p-5"
                style={{ background: "rgba(179, 229, 252, 0.2)", border: "1px solid rgba(3, 169, 244, 0.3)" }}
              >
                <h4
                  className="text-base font-semibold mb-3 flex items-center gap-2"
                  style={{ color: "#0277BD" }}
                >
                  Φυσιολογικά
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </h4>
                <ul className="space-y-2 text-sm" style={{ color: "#01579B" }}>
                  {weekData.motherChanges.normalSymptoms.map((symptom, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {weekData.motherChanges.warningSigns && weekData.motherChanges.warningSigns.length > 0 && (
              <div
                className="rounded-2xl p-5"
                style={{ background: "rgba(255, 205, 210, 0.2)", border: "1px solid rgba(244, 67, 54, 0.3)" }}
              >
                <h4
                  className="text-base font-semibold mb-3 flex items-center gap-2"
                  style={{ color: "#C62828" }}
                >
                  Πότε να καλέσεις γιατρό
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </h4>
                <ul className="space-y-2 text-sm" style={{ color: "#B71C1C" }}>
                  {weekData.motherChanges.warningSigns.map((sign, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div
            className="rounded-2xl p-5 flex items-start gap-4"
            style={{ background: "rgba(255, 245, 157, 0.3)", border: "1px solid rgba(251, 192, 45, 0.3)" }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(255, 193, 7, 0.2)" }}
            >
              <span className="text-xl">💭</span>
            </div>
            <div>
              <p className="text-sm leading-relaxed" style={{ color: "#6D4C41" }}>
                Θυμήσου: Κάθε εγκυμοσύνη είναι μοναδική. Αυτά που βιώνεις μπορεί να διαφέρουν από άλλες
                γυναίκες. Αν έχεις οποιαδήποτε ανησυχία, μη διστάσεις να επικοινωνήσεις με τον μαιευτήρα σου.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-base" style={{ color: "#7B8AAA" }}>
            Δεν υπάρχουν διαθέσιμες πληροφορίες για αυτή την εβδομάδα.
          </p>
        </div>
      )}
    </div>
  );
}

export default BodyChanges;