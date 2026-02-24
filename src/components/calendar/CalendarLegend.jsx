const legendItems = [
  { color: "#E8B4C8", label: "Social" },
  { color: "#B8C9E8", label: "Ραντεβού με γιατρό" },
  { color: "#D3DFF2", label: "Συμπτώματα" },
  { color: "#F6DCE7", label: "Ορόσημο" },
  { color: "#C9D6E8", label: "Απλή Υπενθύμιση" },
];

function CalendarLegend() {
  return (
    <div
      className="rounded-3xl shadow-xl p-6 sm:p-8"
      style={{
        background: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(10px)",
      }}
    >
      <h2
        className="text-xl font-semibold mb-4"
        style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
      >
        Υπόμνημα Χρωμάτων
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {legendItems.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ background: item.color }} />
            <span className="text-sm" style={{ color: "#5A6B8C" }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CalendarLegend;