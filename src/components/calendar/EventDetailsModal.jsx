import { createPortal } from "react-dom";
import { parseDateFromString } from '../../utils/dateHelpers';

function EventDetailsModal({ isOpen, onClose, event, onEdit, onDelete }) {
  if (!isOpen || !event) return null;

  const formatDate = (dateString) => {
    const date = parseDateFromString(dateString);
    return date.toLocaleDateString("el-GR", {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTimeRange = (startTime) => {
    const start = startTime.substring(0, 5);
    return `${start}`;
  };

  const getEventTypeLabel = (type) => {
    const types = {
      social: "Social",
      doctor_appointment: "Ραντεβού με γιατρό",
      symptom_log: "Καταχώριση συμπτώματος",
      milestone: "Ορόσημο",
      reminder: "Απλή Υπενθύμιση"
    };
    return types[type] || type;
  };

  const modalContent = (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className="relative z-10 w-full max-w-md rounded-3xl shadow-2xl p-6 sm:p-8 animate-fadeIn"
        style={{
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div className="flex justify-between items-center mb-6">
          <h3
            className="text-xl sm:text-2xl font-light"
            style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
          >
            Λεπτομέρειες Event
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

        <div className="space-y-5">
          <div
            className="flex items-center gap-3 p-4 rounded-2xl"
            style={{
              backgroundImage: `linear-gradient(135deg, ${event.color}15 0%, ${event.color}25 100%)`,
            }}
          >
            <div
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ background: event.color }}
            />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium mb-1" style={{ color: "#8FA4C4" }}>
                {getEventTypeLabel(event.event_type)}
              </div>
              <h4 className="text-lg font-semibold truncate" style={{ color: "#4A5568" }}>
                {event.title}
              </h4>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg" style={{ background: "rgba(232, 180, 200, 0.15)" }}>
                <svg className="w-5 h-5" style={{ color: "#E8B4C8" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-xs font-medium mb-1" style={{ color: "#8FA4C4" }}>
                  Ημερομηνία
                </div>
                <div className="text-sm" style={{ color: "#5A6B8C" }}>
                  {formatDate(event.event_date)}
                </div>
              </div>
            </div>

            {event.event_time &&
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg" style={{ background: "rgba(184, 201, 232, 0.15)" }}>
                <svg className="w-5 h-5" style={{ color: "#B8C9E8" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-xs font-medium mb-1" style={{ color: "#8FA4C4" }}>
                  Ώρα
                </div>
                <div className="text-sm" style={{ color: "#5A6B8C" }}>
                  {formatTimeRange(event.event_time)}
                </div>
              </div>
            </div>
            }

            {event.location && (
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg" style={{ background: "rgba(211, 223, 242, 0.15)" }}>
                  <svg className="w-5 h-5" style={{ color: "#D3DFF2" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="text-xs font-medium mb-1" style={{ color: "#8FA4C4" }}>
                    Τοποθεσία
                  </div>
                  <div className="text-sm" style={{ color: "#5A6B8C" }}>
                    {event.location}
                  </div>
                </div>
              </div>
            )}

            {event.description && (
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg" style={{ background: "rgba(246, 220, 231, 0.15)" }}>
                  <svg className="w-5 h-5" style={{ color: "#F6DCE7" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="text-xs font-medium mb-1" style={{ color: "#8FA4C4" }}>
                    Περιγραφή
                  </div>
                  <div className="text-sm whitespace-pre-wrap" style={{ color: "#5A6B8C" }}>
                    {event.description}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => onEdit(event)}
              className="flex-1 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{
                background: "rgba(184, 201, 232, 0.3)",
                color: "#5A6B8C",
              }}
            >
              Επεξεργασία
            </button>
            <button
              onClick={() => onDelete(event.id)}
              className="flex-1 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                color: "white",
              }}
            >
              Διαγραφή
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

export default EventDetailsModal;