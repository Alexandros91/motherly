function EventModalActions({ mode, onClose }) {
  return (
    <div className="flex gap-3 pt-4">
      <button
        type="button"
        onClick={onClose}
        className="flex-1 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 cursor-pointer"
        style={{
          background: "rgba(216, 208, 240, 0.3)",
          color: "#5A6B8C",
        }}
      >
        Ακύρωση
      </button>
      <button
        type="submit"
        className="flex-1 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
        style={{
          background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
          color: "white",
        }}
      >
        {mode === "edit" ? "Ενημέρωση" : "Δημιουργία"}
      </button>
    </div>
  );
}

export default EventModalActions;