import { useState } from "react";

function TipsAndAdvice({ currentWeek, weekData }) {
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };
  const defaultTips = {
    nutrition: [
      "Συνέχισε να παίρνεις φολικό οξύ (400mcg ημερησίως)",
      "Τρώγε μικρά, συχνά γεύματα",
      "Μείνε ενυδατωμένη - πίνε τουλάχιστον 8 ποτήρια νερό",
    ],
    exercise: [
      "Κάνε ήπια άσκηση (περπάτημα, yoga εγκυμοσύνης)",
      "Ξεκούρασε όσο χρειάζεσαι",
      "Κοιμήσου στο πλάι (αριστερά)",
    ],
    avoidances: [
      "Αποφυγή αλκοόλ και καπνίσματος",
      "Περιόρισε την καφεΐνη (<200mg/ημέρα)",
      "Μην σηκώνεις βαριά αντικείμενα",
    ],
    preparation: [
      "Κλείσε ραντεβού με μαιευτήρα",
      "Άρχισε να διαβάζεις για την εγκυμοσύνη",
      "Κράτα ημερολόγιο της εγκυμοσύνης σου",
    ],
  };

  const tips = weekData?.tips || defaultTips;

  const tipCategories = [
    {
      key: "nutrition",
      category: "Διατροφή",
      tips: tips.nutrition || [],
    },
    {
      key: "exercise",
      category: "Άσκηση & Ξεκούραση",
      tips: tips.exercise || [],
    },
    {
      key: "avoidances",
      category: "Αποφυγές",
      tips: tips.avoidances || [],
    },
    {
      key: "preparation",
      category: "Προετοιμασία",
      tips: tips.preparation || [],
    },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Tips Section */}
      <div
        className="rounded-3xl shadow-xl p-6 sm:p-8"
        style={{
          background: "rgba(255,255,255,0.8)",
          backdropFilter: "blur(10px)",
        }}
      >
        <h2
          className="text-2xl font-light mb-6"
          style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
        >
          Προτάσεις και Tips - {currentWeek}η εβδομάδα
        </h2>

        <div
          className="rounded-2xl p-5 mb-6"
          style={{
            background:
              "linear-gradient(135deg, rgba(232,180,200,0.15) 0%, rgba(184,201,232,0.15) 100%)",
            border: "1px solid rgba(184,201,232,0.4)",
          }}
        >
          <p className="text-sm leading-relaxed" style={{ color: "#5A6B8C" }}>
            Κατάγραψε τα συμπτώματά σου στο ημερολόγιο για να τα παρακολουθείς
            και να λαμβάνεις χρήσιμες πληροφορίες γι' αυτά. Θα ανακαλύψεις
            επίσης πώς άλλες έγκυες βιώνουν την εγκυμοσύνη τους και ότι δεν
            είσαι μόνη σε αυτό που νιώθεις.
          </p>
        </div>

        <div className="space-y-6">
          {tipCategories.map(
            (section, index) =>
              section.tips.length > 0 && (
                <div key={index}>
                  <button
                    type="button"
                    onClick={() => toggleSection(section.key)}
                    className="w-full flex items-center justify-between mb-3"
                  >
                    <h3
                      className="text-lg font-semibold flex items-center gap-2"
                      style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
                    >
                      {section.category}
                    </h3>
                    <svg
                      className="w-5 h-5 transition-transform duration-300"
                      style={{
                        color: "#5A6B8C",
                        transform: openSections[section.key]
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                      }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {openSections[section.key] && (
                    <div className="grid gap-3">
                      {section.tips.map((tip, tipIndex) => (
                        <div
                          key={tipIndex}
                          className="flex items-start gap-3 p-4 rounded-xl transition-all hover:scale-102"
                          style={{ background: "rgba(216, 208, 240, 0.3)" }}
                        >
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{
                              background:
                                "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                            }}
                          >
                            <svg
                              className="w-3 h-3"
                              fill="white"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                          <p
                            className="text-sm leading-relaxed flex-1"
                            style={{ color: "#5A6B8C" }}
                          >
                            {tip}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ),
          )}

          {(weekData?.doctorVisit || weekData?.examinations.length > 0) && (
            <div
              className="rounded-2xl p-6 mt-6"
              style={{
                background: "linear-gradient(135deg, #D3DFF2 0%, #F6DCE7 100%)",
              }}
            >
              <h3
                className="text-lg font-semibold mb-3 flex items-center gap-2"
                style={{ color: "#4A5568" }}
              >
                <span className="text-2xl">🏥</span>
                Επίσκεψη Γιατρού
              </h3>
              {weekData.doctorVisit && (
                <p className="text-sm mb-3" style={{ color: "#5A6B8C" }}>
                  {weekData.doctorVisitNotes}
                </p>
              )}
              {weekData.examinations && weekData.examinations.length > 0 && (
                <div className="space-y-2">
                  <p
                    className="text-xs font-semibold"
                    style={{ color: "#7B8AAA" }}
                  >
                    Προγραμματισμένες εξετάσεις:
                  </p>
                  {weekData.examinations.map((exam, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2 p-3 rounded-xl"
                      style={{ background: "rgba(255,255,255,0.6)" }}
                    >
                      <span
                        className="text-sm font-medium"
                        style={{ color: "#4A5568" }}
                      >
                        • {exam.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TipsAndAdvice;
