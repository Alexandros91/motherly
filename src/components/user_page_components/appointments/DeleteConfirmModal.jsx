function DeleteConfirmModal({ isOpen, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onCancel}
      />

      <div
        className="relative z-10 w-full max-w-md rounded-3xl shadow-2xl p-6 sm:p-8 animate-fadeIn"
        style={{
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <h3
          className="text-xl sm:text-2xl font-light mb-4 text-center"
          style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
        >
          Ακύρωση Ραντεβού
        </h3>

        <p
          className="text-sm sm:text-base text-center mb-6"
          style={{ color: "#5A6B8C" }}
        >
          Είσαι σίγουρη ότι θέλεις να ακυρώσεις το ραντεβού σου;
        </p>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 cursor-pointer"
            style={{
              background: "rgba(216, 208, 240, 0.3)",
              color: "#5A6B8C",
            }}
          >
            Όχι
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
              color: "white",
            }}
          >
            Ναι
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmModal;