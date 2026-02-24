import { getWeekData } from "../../utils/pregnancyWeekHelpers";
import Baby3DModel from "./Baby3DModel";

function WeeklySummary({ currentWeek }) {
  const weekData = getWeekData(currentWeek);

  if (!weekData) {
    return (
      <div
        className="rounded-3xl shadow-xl p-6 sm:p-8 animate-fadeIn"
        style={{
          background: "rgba(255,255,255,0.8)",
          backdropFilter: "blur(10px)",
        }}
      >
        <p className="text-center text-base" style={{ color: "#7B8AAA" }}>
          Δεν υπάρχουν διαθέσιμες πληροφορίες για αυτή την εβδομάδα.
        </p>
      </div>
    );
  }

  const { title, babySize, babyDevelopment, funFact } = weekData;

  return (
    <div
      className="rounded-3xl shadow-xl p-6 sm:p-8 animate-fadeIn overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(10px)",
      }}
    >
      <h2
        className="text-2xl font-light mb-6"
        style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
      >
        {title}
      </h2>

      <div className="space-y-6 min-w-0 max-w-full">
        <div className="grid md:grid-cols-2 gap-6 min-w-0 max-w-full">
          <div
            className="rounded-2xl p-4 sm:p-8 flex flex-col items-center justify-center min-w-0"
            style={{
              background: "linear-gradient(135deg, #F6DCE7 0%, #E8B4C8 100%)",
            }}
          >
            <Baby3DModel />
            <p
              className="text-lg font-semibold text-center mb-2 mt-4"
              style={{ color: "#5A6B8C" }}
            >
              Μέγεθος μωρού
            </p>
            <p
              className="text-2xl font-bold text-center"
              style={{ color: "#4A5568" }}
            >
              ~{babySize.lengthCm}cm
            </p>
            <p
              className="text-sm text-center mt-2"
              style={{ color: "#7B8AAA" }}
            >
              Περίπου σαν...
            </p>
            <div
              className="mt-3 px-6 py-2 rounded-full"
              style={{ background: "rgba(255,255,255,0.6)" }}
            >
              <p
                className="text-base font-medium text-center"
                style={{ color: "#5A6B8C" }}
              >
                {babySize.emoji} {babySize.comparison}
              </p>
            </div>
            {babySize.weightGrams > 0 && (
              <p
                className="text-sm text-center mt-2"
                style={{ color: "#7B8AAA" }}
              >
                Βάρος: ~
                {babySize.weightGrams > 1000
                  ? `${(babySize.weightGrams / 1000).toFixed(1)}kg`
                  : `${babySize.weightGrams}g`}
              </p>
            )}
          </div>

          <div className="flex flex-col justify-center min-w-0">
            <div
              className="rounded-2xl p-6 mb-4"
              style={{ background: "rgba(211, 223, 242, 0.4)" }}
            >
              <h3
                className="text-lg font-semibold mb-3 flex items-center gap-2"
                style={{ color: "#4A5568" }}
              >
                Ανάπτυξη αυτή την εβδομάδα
              </h3>
              <p
                className="text-base leading-relaxed"
                style={{ color: "#5A6B8C" }}
              >
                {babyDevelopment.description}
              </p>
            </div>

            {babyDevelopment.milestones &&
              babyDevelopment.milestones.length > 0 && (
                <div className="space-y-2">
                  <h4
                    className="text-sm font-semibold mb-2"
                    style={{ color: "#7B8AAA" }}
                  >
                    Βασικά ορόσημα:
                  </h4>
                  {babyDevelopment.milestones.map((milestone, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-xl"
                      style={{ background: "rgba(255,255,255,0.5)" }}
                    >
                      <span className="text-sm" style={{ color: "#5A6B8C" }}>
                        {milestone}
                      </span>
                    </div>
                  ))}
                </div>
              )}
          </div>
        </div>

        {funFact && (
          <div
            className="rounded-2xl p-5 flex items-start gap-4"
            style={{
              background: "rgba(255, 243, 224, 0.5)",
              border: "1px solid rgba(255, 152, 0, 0.2)",
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(255, 152, 0, 0.15)" }}
            >
              <span className="text-xl">💡</span>
            </div>
            <div>
              <h4
                className="text-base font-semibold mb-2"
                style={{ color: "#E65100" }}
              >
                Fact of the week
              </h4>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#BF360C" }}
              >
                {funFact}
              </p>
            </div>
          </div>
        )}
      </div>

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
              <p className="text-xs font-semibold" style={{ color: "#7B8AAA" }}>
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
                    <span className="font-semibold">• {exam.name}:</span>{" "}
                    {exam.description}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default WeeklySummary;
