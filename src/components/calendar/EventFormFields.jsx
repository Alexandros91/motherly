import { eventTypes, notificationOptions, symptomsList } from "../../data/pregnancy/eventModalConstants";
import CustomSelect from "../common/CustomSelect";

function EventFormFields({ formData, showDescription, showLocation, showCustomSymptom, onInputChange, onShowDescription, onShowLocation }) {
  const selectedEventType = eventTypes.find(t => t.value === formData.event_type);
  const showTimeFields = ["social", "doctor_appointment", "reminder"].includes(formData.event_type);
  const showLocationField = ["social", "doctor_appointment"].includes(formData.event_type);

  return (
    <div className="space-y-5">
      <CustomSelect
        id="event_type"
        name="event_type"
        label="Τύπος Event"
        value={formData.event_type}
        onChange={onInputChange}
        options={eventTypes}
        required
        style={{
          backgroundImage: `linear-gradient(135deg, ${selectedEventType?.color}15 0%, ${selectedEventType?.color}25 100%)`,
        }}
      />

      {formData.event_type === "symptom_log" ? (
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
            Σύμπτωμα <span style={{ color: "#D4A5B9" }}>*</span>
          </label>
          <div className="relative">
            <select
              id="title"
              name="title"
              value={showCustomSymptom ? "Άλλο..." : formData.title}
              onChange={onInputChange}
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
              <svg className="w-5 h-5" style={{ color: "#5A6B8C" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          {showCustomSymptom && (
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={onInputChange}
              placeholder="Περιγράψτε το σύμπτωμά σας"
              className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all mt-3"
              required
            />
          )}
        </div>
      ) : (
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
            Τίτλος <span style={{ color: "#D4A5B9" }}>*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={onInputChange}
            placeholder="π.χ. Ραντεβού με γιατρό"
            className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
            required
          />
        </div>
      )}

      {!showDescription && (
        <button
          type="button"
          onClick={onShowDescription}
          className="flex items-center gap-2 text-sm font-medium transition-all hover:opacity-70"
          style={{ color: "#5A6B8C" }}
        >
          <span className="flex items-center justify-center w-5 h-5 rounded-full" style={{ background: "rgba(232, 180, 200, 0.3)" }}>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </span>
          Περιγραφή
        </button>
      )}

      {showDescription && (
        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
            Περιγραφή
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={onInputChange}
            placeholder="Προσθέστε λεπτομέρειες..."
            rows="3"
            className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all resize-none"
          />
        </div>
      )}

      {showLocationField && !showLocation && (
        <button
          type="button"
          onClick={onShowLocation}
          className="flex items-center gap-2 text-sm font-medium transition-all hover:opacity-70"
          style={{ color: "#5A6B8C" }}
        >
          <span className="flex items-center justify-center w-5 h-5 rounded-full" style={{ background: "rgba(232, 180, 200, 0.3)" }}>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </span>
          Τοποθεσία
        </button>
      )}

      {showLocationField && showLocation && (
        <div>
          <label htmlFor="location" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
            Τοποθεσία
          </label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={onInputChange}
            placeholder="π.χ. Ιατρείο Δρ. Παπαδόπουλος"
            className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
          />
        </div>
      )}

      {showTimeFields ? (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="event_date" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
              Ημερομηνία <span style={{ color: "#D4A5B9" }}>*</span>
            </label>
            <input
              type="date"
              id="event_date"
              name="event_date"
              value={formData.event_date}
              onChange={onInputChange}
              className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
              required
            />
          </div>
          <div>
            <label htmlFor="event_time" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
              Ώρα <span style={{ color: "#D4A5B9" }}>*</span>
            </label>
            <input
              type="time"
              id="event_time"
              name="event_time"
              value={formData.event_time}
              onChange={onInputChange}
              className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
              required
            />
          </div>
        </div>
      ) : (
        <div>
          <label htmlFor="event_date" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
            Ημερομηνία <span style={{ color: "#D4A5B9" }}>*</span>
          </label>
          <input
            type="date"
            id="event_date"
            name="event_date"
            value={formData.event_date}
            onChange={onInputChange}
            className="w-full px-4 py-3 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
            required
          />
        </div>
      )}

      <CustomSelect
        id="notification_minutes_before"
        name="notification_minutes_before"
        label="Ειδοποίηση"
        value={formData.notification_minutes_before === null ? "none" : formData.notification_minutes_before}
        onChange={onInputChange}
        options={notificationOptions}
        required
      />
    </div>
  );
}

export default EventFormFields;