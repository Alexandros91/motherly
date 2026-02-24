function EventModalHeader({ mode, onClose }) {
  return (
    <div className="flex justify-between items-center mb-6">
      <h3
        className="text-xl sm:text-2xl font-light"
        style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
      >
        {mode === "edit" ? "Επεξεργασία Event" : "Νέο Event"}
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
  );
}

export default EventModalHeader;