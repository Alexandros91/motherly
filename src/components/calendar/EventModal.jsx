import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import CustomSelect from "../common/CustomSelect";

function EventModal({
  isOpen,
  onClose,
  onSave,
  event,
  mode = "create",
  selectedSlot,
}) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    event_date: "",
    event_time: "",
    event_end_time: "",
    all_day: false,
    event_type: "social",
    color: "#E8B4C8",
    notification_minutes_before: 1440,
  });

  const [showDescription, setShowDescription] = useState(false);
  const [showLocation, setShowLocation] = useState(false);
  const [showCustomSymptom, setShowCustomSymptom] = useState(false);

  const symptomsList = [
    "Ναυτία",
    "Κούραση",
    "Πονοκέφαλος",
    "Πόνος στη μέση",
    "Οίδημα (πρήξιμο)",
    "Καούρα",
    "Δυσκοιλιότητα",
    "Ζαλάδα",
    "Συχνουρία",
    "Αϋπνία",
    "Κράμπες",
    "Πόνος στο στήθος",
    "Διάθεση για συγκεκριμένες τροφές",
    "Άλλο...",
  ];

  const eventTypes = [
    { value: "social", label: "Social", color: "#E8B4C8" },
    {
      value: "doctor_appointment",
      label: "Ραντεβού με γιατρό",
      color: "#B8C9E8",
    },
    { value: "reminder", label: "Απλή Υπενθύμιση", color: "#C9D6E8" },
    { value: "symptom_log", label: "Συμπτώματα", color: "#D3DFF2" },
    { value: "milestone", label: "Ορόσημο", color: "#F6DCE7" },
  ];

  const notificationOptions = [
    { value: "none", label: "Χωρίς ειδοποίηση" },
    { value: 0, label: "Κατά την ώρα του event" },
    { value: 15, label: "15 λεπτά πριν" },
    { value: 30, label: "30 λεπτά πριν" },
    { value: 60, label: "1 ώρα πριν" },
    { value: 120, label: "2 ώρες πριν" },
    { value: 1440, label: "1 μέρα πριν" },
    { value: 2880, label: "2 μέρες πριν" },
    { value: 10080, label: "1 εβδομάδα πριν" },
  ];

  useEffect(() => {
    if (event && mode === "edit") {
      setFormData({
        title: event.title || "",
        description: event.description || "",
        location: event.location || "",
        event_date: event.event_date || "",
        event_time: event.event_time || "",
        event_end_time: event.event_end_time || "",
        all_day: event.all_day || false,
        event_type: event.event_type || "social",
        color: event.color || "#E8B4C8",
        notification_minutes_before:
          event.notification_minutes_before === null
            ? "none"
            : event.notification_minutes_before || 1440,
      });
      setShowDescription(!!event.description);
      setShowLocation(!!event.location);

      if (event.event_type === "symptom_log" && event.title) {
        const isPresetSymptom = symptomsList.includes(event.title);
        setShowCustomSymptom(!isPresetSymptom && event.title !== "Άλλο...");
      }
    } else if (!event || mode === "create") {
      setFormData({
        title: "",
        description: "",
        location: "",
        event_date: selectedSlot?.event_date || "",
        event_time: "",
        event_end_time: "",
        all_day: false,
        event_type: "social",
        color: "#E8B4C8",
        notification_minutes_before: 1440,
      });
      setShowDescription(false);
      setShowLocation(false);
      setShowCustomSymptom(false);
    }
  }, [event, mode, isOpen, selectedSlot]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "notification_minutes_before") {
      setFormData((prev) => ({
        ...prev,
        [name]: value === "none" ? null : parseInt(value),
      }));
    } else if (name === "event_type") {
      const selectedType = eventTypes.find((t) => t.value === value);
      setFormData((prev) => ({
        ...prev,
        event_type: value,
        color: selectedType.color,
        title: value === "symptom_log" ? "" : prev.title,
      }));
      if (value === "symptom_log") {
        setShowCustomSymptom(false);
      }
    } else if (name === "title" && formData.event_type === "symptom_log") {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
      if (value === "Άλλο...") {
        setShowCustomSymptom(true);
        setFormData((prev) => ({
          ...prev,
          title: "",
        }));
      } else {
        setShowCustomSymptom(false);
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSave = {
      ...formData,
      notification_minutes_before:
        formData.notification_minutes_before === "none"
          ? null
          : formData.notification_minutes_before,
    };
    onSave(dataToSave);
  };

  if (!isOpen) return null;

  const selectedEventType = eventTypes.find(
    (t) => t.value === formData.event_type,
  );

  const modalContent = (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className="relative z-10 w-full max-w-lg rounded-3xl shadow-2xl p-6 sm:p-8 animate-fadeIn overflow-hidden"
        style={{
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(10px)",
          maxHeight: "90vh",
        }}
      >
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
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div
          className="overflow-y-auto pr-4 custom-scrollbar"
          style={{
            maxHeight: "calc(90vh - 140px)",
            marginLeft: "-4px",
            paddingLeft: "4px",
          }}
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <CustomSelect
              id="event_type"
              name="event_type"
              label="Τύπος Event"
              value={formData.event_type}
              onChange={handleInputChange}
              options={eventTypes}
              required
              style={{
                backgroundImage: `linear-gradient(135deg, ${selectedEventType?.color}15 0%, ${selectedEventType?.color}25 100%)`,
              }}
            />

            {formData.event_type === "symptom_log" ? (
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#5A6B8C" }}
                >
                  Σύμπτωμα <span style={{ color: "#D4A5B9" }}>*</span>
                </label>
                <div className="relative">
                  <select
                    id="title"
                    name="title"
                    value={showCustomSymptom ? "Άλλο..." : formData.title}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all appearance-none cursor-pointer"
                    style={{ paddingRight: "40px" }}
                    required={!showCustomSymptom}
                  >
                    <option value="">Επιλέξτε σύμπτωμα</option>
                    {symptomsList.map((symptom) => (
                      <option key={symptom} value={symptom}>
                        {symptom}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg
                      className="w-5 h-5"
                      style={{ color: "#5A6B8C" }}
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
                  </div>
                </div>
                {showCustomSymptom && (
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Περιγράψτε το σύμπτωμά σας"
                    className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all mt-3"
                    required
                  />
                )}
              </div>
            ) : (
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#5A6B8C" }}
                >
                  Τίτλος <span style={{ color: "#D4A5B9" }}>*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="π.χ. Ραντεβού με γιατρό"
                  className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
                  required
                />
              </div>
            )}

            {!showDescription && (
              <button
                type="button"
                onClick={() => setShowDescription(true)}
                className="flex items-center gap-2 text-sm font-medium transition-all hover:opacity-70"
                style={{ color: "#5A6B8C" }}
              >
                <span
                  className="flex items-center justify-center w-5 h-5 rounded-full"
                  style={{ background: "rgba(232, 180, 200, 0.3)" }}
                >
                  <svg
                    className="w-3 h-3"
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
                </span>
                Περιγραφή
              </button>
            )}

            {showDescription && (
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#5A6B8C" }}
                >
                  Περιγραφή
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Προσθέστε λεπτομέρειες..."
                  rows="3"
                  className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all resize-none"
                />
              </div>
            )}

            {(formData.event_type === "social" ||
              formData.event_type === "doctor_appointment") &&
              !showLocation && (
                <button
                  type="button"
                  onClick={() => setShowLocation(true)}
                  className="flex items-center gap-2 text-sm font-medium transition-all hover:opacity-70"
                  style={{ color: "#5A6B8C" }}
                >
                  <span
                    className="flex items-center justify-center w-5 h-5 rounded-full"
                    style={{ background: "rgba(232, 180, 200, 0.3)" }}
                  >
                    <svg
                      className="w-3 h-3"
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
                  </span>
                  Τοποθεσία
                </button>
              )}

            {(formData.event_type === "social" ||
              formData.event_type === "doctor_appointment") &&
              showLocation && (
                <div>
                  <label
                    htmlFor="location"
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#5A6B8C" }}
                  >
                    Τοποθεσία
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="π.χ. Ιατρείο Δρ. Παπαδόπουλος"
                    className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
                  />
                </div>
              )}

            {formData.event_type === "social" ||
            formData.event_type === "doctor_appointment" ||
            formData.event_type === "reminder" ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="event_date"
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#5A6B8C" }}
                  >
                    Ημερομηνία <span style={{ color: "#D4A5B9" }}>*</span>
                  </label>
                  <input
                    type="date"
                    id="event_date"
                    name="event_date"
                    value={formData.event_date}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="event_time"
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#5A6B8C" }}
                  >
                    Ώρα <span style={{ color: "#D4A5B9" }}>*</span>
                  </label>
                  <input
                    type="time"
                    id="event_time"
                    name="event_time"
                    value={formData.event_time}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
                    required
                  />
                </div>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="event_date"
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#5A6B8C" }}
                >
                  Ημερομηνία <span style={{ color: "#D4A5B9" }}>*</span>
                </label>
                <input
                  type="date"
                  id="event_date"
                  name="event_date"
                  value={formData.event_date}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
                  required
                />
              </div>
            )}

            {(formData.event_type === "social" ||
              formData.event_type === "doctor_appointment" ||
              formData.event_type === "reminder") && (
              <CustomSelect
                id="notification_minutes_before"
                name="notification_minutes_before"
                label="Ειδοποίηση"
                value={
                  formData.notification_minutes_before === null
                    ? "none"
                    : formData.notification_minutes_before
                }
                onChange={handleInputChange}
                options={notificationOptions}
                required
              />
            )}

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
                  background:
                    "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                  color: "white",
                }}
              >
                {mode === "edit" ? "Ενημέρωση" : "Δημιουργία"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

export default EventModal;
