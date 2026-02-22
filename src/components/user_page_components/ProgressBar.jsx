function ProgressBar({ currentWeek, totalWeeks = 40 }) {
  const progressPercentage = (currentWeek / totalWeeks) * 100;
  
  const trimester1End = 13;
  const trimester2End = 27;
  
  const trimester1Percentage = (trimester1End / totalWeeks) * 100;
  const trimester2Percentage = (trimester2End / totalWeeks) * 100;

  return (
    <div
      className="rounded-3xl shadow-xl p-8"
      style={{
        background: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="flex justify-between items-center mb-4">
        <h2
          className="text-2xl font-light"
          style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
        >
          Η πορεία σου
        </h2>
        <span
          className="text-lg font-semibold"
          style={{
            background: "linear-gradient(135deg, #D4A5B9 0%, #8FA4C4 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Εβδομάδα {currentWeek} / {totalWeeks}
        </span>
      </div>

      <div className="relative w-full h-6 rounded-full overflow-hidden bg-gray-200">
        {/* Trimester Background Sections */}
        <div className="absolute inset-0 flex">
          {/* First Trimester - Light Pink */}
          <div 
            className="h-full"
            style={{ 
              width: `${trimester1Percentage}%`,
              background: "#F8E8EE"
            }}
          />
          <div 
            className="h-full"
            style={{ 
              width: `${trimester2Percentage - trimester1Percentage}%`,
              background: "#E8E0F5"
            }}
          />
          <div 
            className="h-full"
            style={{ 
              width: `${100 - trimester2Percentage}%`,
              background: "#DDE8F5"
            }}
          />
        </div>
        
        <div
          className="absolute h-full transition-all duration-500 ease-out flex items-center justify-end pr-2"
          style={{
            width: `${progressPercentage}%`,
            background: "linear-gradient(90deg, #E8B4C8 0%, #B8A5D4 50%, #A5BED4 100%)",
          }}
        >
            <span className="text-xs font-medium text-white">

            </span>
        </div>
        
        <div 
          className="absolute top-0 h-full w-px bg-white shadow-sm"
          style={{ left: `${trimester1Percentage}%` }}
        />
        <div 
          className="absolute top-0 h-full w-px bg-white shadow-sm"
          style={{ left: `${trimester2Percentage}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;