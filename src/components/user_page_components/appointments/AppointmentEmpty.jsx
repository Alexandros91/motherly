function AppointmentEmpty({ appointmentName, onAddClick }) {
  return (
    <div>
      <p className="text-base mb-3" style={{ color: "#5A6B8C" }}>
        <span className="font-medium">{appointmentName}</span>
      </p>
      <button
        onClick={onAddClick}
        className="inline-flex items-center gap-2 text-sm font-medium hover:underline transition-all cursor-pointer"
        style={{ color: "#D4A5B9" }}
      >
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
            d="M12 4v16m8-8H4"
          />
        </svg>
        Πρόσθεσε ραντεβού
      </button>
    </div>
  );
}

export default AppointmentEmpty;