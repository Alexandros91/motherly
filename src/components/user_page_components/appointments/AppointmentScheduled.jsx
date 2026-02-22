function AppointmentScheduled({ appointment, onEdit, onDelete }) {
  return (
    <div>
      <p className="text-base mb-3" style={{ color: "#5A6B8C" }}>
        <span className="font-medium">{appointment.name}</span>
      </p>
      <div
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
        style={{ background: "#F6DCE7" }}
      >
        <svg
          className="w-5 h-5"
          style={{ color: "#D4A5B9" }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <span className="text-sm font-medium" style={{ color: "#5A6B8C" }}>
          Ραντεβού: {appointment.date}, {appointment.time}
        </span>
      </div>
      <div className="mt-2 flex gap-3">
        <button
          onClick={onEdit}
          className="text-sm underline hover:no-underline transition-all cursor-pointer"
          style={{ color: "#8FA4C4" }}
        >
          Επεξεργασία
        </button>
        <button
          onClick={onDelete}
          className="text-sm underline hover:no-underline transition-all cursor-pointer"
          style={{ color: "#D4A5B9" }}
        >
          Ακύρωση
        </button>
      </div>
    </div>
  );
}

export default AppointmentScheduled;