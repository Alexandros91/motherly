function AppointmentForm({
  appointment,
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
  onSave,
  onCancel,
}) {
  return (
    <div className="space-y-4">
      <p className="text-base mb-3" style={{ color: "#5A6B8C" }}>
        <span className="font-medium">{appointment.name}</span>
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="date"
            className="block text-sm font-medium mb-1"
            style={{ color: "#5A6B8C" }}
          >
            Ημερομηνία
          </label>
          <input
            type="date"
            id="date"
            value={selectedDate}
            onChange={(e) => onDateChange(e.target.value)}
            className="w-full px-4 py-2 rounded-xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
            style={{ focusRingColor: "#B8C9E8" }}
          />
        </div>

        <div>
          <label
            htmlFor="time"
            className="block text-sm font-medium mb-1"
            style={{ color: "#5A6B8C" }}
          >
            Ώρα
          </label>
          <input
            type="time"
            id="time"
            value={selectedTime}
            onChange={(e) => onTimeChange(e.target.value)}
            className="w-full px-4 py-2 rounded-xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
            style={{ focusRingColor: "#B8C9E8" }}
          />
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onSave}
          className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
            color: "white",
          }}
        >
          Αποθήκευση
        </button>
        <button
          onClick={onCancel}
          className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-gray-100 cursor-pointer"
          style={{
            background: "white",
            color: "#7B8AAA",
          }}
        >
          Ακύρωση
        </button>
      </div>
    </div>
  );
}

export default AppointmentForm;
