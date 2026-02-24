import CalendarView from "./CalendarView";
import ErrorMessage from "../user_page_components/ErrorMessage";

function CalendarHeader({ events, error, onNewEvent, onSelectEvent, onSelectSlot }) {
  return (
    <div
      className="rounded-3xl shadow-xl p-6 sm:p-8"
      style={{
        background: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1
            className="text-2xl sm:text-3xl font-light mb-2"
            style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
          >
            Το Ημερολόγιό μου
          </h1>
        </div>
        <button
          onClick={onNewEvent}
          className="w-full sm:w-auto px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
            color: "white",
          }}
        >
          + Νέο Event
        </button>
      </div>

      {error && <ErrorMessage message={error} type={error.includes("επιτυχ") ? "success" : "error"} />}

      <CalendarView
        events={events}
        onSelectEvent={onSelectEvent}
        onSelectSlot={onSelectSlot}
      />
    </div>
  );
}

export default CalendarHeader;