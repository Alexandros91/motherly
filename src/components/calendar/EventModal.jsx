import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import EventModalHeader from "./EventModalHeader";
import EventModalActions from "./EventModalActions";
import EventFormFields from "./EventFormFields";
import {
  eventTypes,
  symptomsList,
} from "../../data/pregnancy/eventModalConstants";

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

  /* eslint-disable react-hooks/set-state-in-effect */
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
  /* eslint-enable react-hooks/set-state-in-effect */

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
      if (value === "Άλλο...") {
        setShowCustomSymptom(true);
        setFormData((prev) => ({ ...prev, title: "" }));
      } else {
        setShowCustomSymptom(false);
        setFormData((prev) => ({ ...prev, [name]: value }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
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
        <EventModalHeader mode={mode} onClose={onClose} />
        <div
          className="overflow-y-auto pr-4 custom-scrollbar"
          style={{
            maxHeight: "calc(90vh - 140px)",
            marginLeft: "-4px",
            paddingLeft: "4px",
          }}
        >
          <form onSubmit={handleSubmit}>
            <EventFormFields
              formData={formData}
              showDescription={showDescription}
              showLocation={showLocation}
              showCustomSymptom={showCustomSymptom}
              onInputChange={handleInputChange}
              onShowDescription={() => setShowDescription(true)}
              onShowLocation={() => setShowLocation(true)}
            />
            <EventModalActions mode={mode} onClose={onClose} />
          </form>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

export default EventModal;
