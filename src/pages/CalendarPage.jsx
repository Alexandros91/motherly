import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { calendarService } from "../services/calendarService";
import { profileService } from "../services/profileService";
import UserPageLayout from "../components/user_page_components/UserPageLayout";
import CalendarView from "../components/calendar/CalendarView";
import EventModal from "../components/calendar/EventModal";
import EventDetailsModal from "../components/calendar/EventDetailsModal";
import SymptomInfoModal from "../components/calendar/SymptomInfoModal";
import ErrorMessage from "../components/user_page_components/ErrorMessage";
import { formatDateToLocal } from '../utils/dateHelpers';

function CalendarPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [showEventModal, setShowEventModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showSymptomInfoModal, setShowSymptomInfoModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [modalMode, setModalMode] = useState("create");
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [pregnancyWeek, setPregnancyWeek] = useState(0);
  const [savedSymptomName, setSavedSymptomName] = useState("");

  useEffect(() => {
    if (user) {
      loadEvents();
      loadPregnancyWeek();
    }
  }, [user]);

  useEffect(() => {
  if (location.state?.openEventId && events.length > 0) {
    const eventToOpen = events.find(e => e.id === location.state.openEventId);
    if (eventToOpen) {
      setSelectedEvent(eventToOpen);
      setShowDetailsModal(true);
      window.history.replaceState({}, document.title);
    }
  }
}, [location.state, events]);

  const calculatePregnancyWeek = (lastPeriodDate) => {
    if (!lastPeriodDate) return 0;

    const lastPeriod = new Date(lastPeriodDate);
    const today = new Date();

    const diffTime = today - lastPeriod;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(diffDays / 7) + 1;

    return Math.max(1, Math.min(40, weeks));
  };

  const loadPregnancyWeek = async () => {
    try {
      const profileData = await profileService.getUserProfile(user.id);
      if (profileData && profileData.last_period_date) {
        const week = calculatePregnancyWeek(profileData.last_period_date);
        setPregnancyWeek(week);
      }
    } catch (error) {
      console.error("Error loading pregnancy week:", error);
    }
  };

  const loadEvents = async () => {
    try {
      setIsLoading(true);
      const data = await calendarService.getUserEvents(user.id);
      setEvents(data);
    } catch (error) {
      console.error("Error loading events:", error);
      setError("Σφάλμα φόρτωσης events");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setShowDetailsModal(true);
  };

  const handleSelectSlot = (slotInfo) => {
    const dateStr = formatDateToLocal(slotInfo.start);
    setSelectedSlot({ event_date: dateStr });
    setModalMode("create");
    setSelectedEvent(null);
    setShowEventModal(true);
  };

  const handleSaveEvent = async (eventData) => {
    try {
      setError("");

      if (modalMode === "create") {
        await calendarService.createEvent(user.id, {
          ...eventData,
          event_date: eventData.event_date || selectedSlot?.event_date
        });

        setError("Το event δημιουργήθηκε επιτυχώς!");

        if (eventData.event_type === "symptom_log") {
          setSavedSymptomName(eventData.title);
          setShowSymptomInfoModal(true);
        }
      } else {
        await calendarService.updateEvent(selectedEvent.id, eventData);
        setError("Το event ενημερώθηκε επιτυχώς!");
      }

      await loadEvents();
      setShowEventModal(false);
      setSelectedEvent(null);
      setSelectedSlot(null);
    } catch (error) {
      console.error("Error saving event:", error);
      setError("Σφάλμα αποθήκευσης event");
    }
  };

  const handleEditEvent = (event) => {
    setSelectedEvent(event);
    setModalMode("edit");
    setShowDetailsModal(false);
    setShowEventModal(true);
  };

  const handleDeleteEvent = async (eventId) => {
    try {
      setError("");
      await calendarService.deleteEvent(eventId);
      await loadEvents();
      setError("Το event διαγράφηκε επιτυχώς!");
      setShowDetailsModal(false);
    } catch (error) {
      console.error("Error deleting event:", error);
      setError("Σφάλμα διαγραφής event");
    }
  };

  if (isLoading) {
    return (
      <UserPageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div
              className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4"
              style={{ borderColor: "#E8B4C8" }}
            />
            <p style={{ color: "#5A6B8C" }}>Φόρτωση...</p>
          </div>
        </div>
      </UserPageLayout>
    );
  }

  return (
    <UserPageLayout>
      <div className="space-y-6 animate-fadeIn">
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
              onClick={() => {
                setModalMode("create");
                setSelectedEvent(null);
                setSelectedSlot(null);
                setShowEventModal(true);
              }}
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
            onSelectEvent={handleSelectEvent}
            onSelectSlot={handleSelectSlot}
          />
        </div>

        <div
          className="rounded-3xl shadow-xl p-6 sm:p-8"
          style={{
            background: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(10px)",
          }}
        >
          <h2
            className="text-xl font-semibold mb-4"
            style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
          >
            Υπόμνημα Χρωμάτων
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ background: "#E8B4C8" }} />
              <span className="text-sm" style={{ color: "#5A6B8C" }}>Social</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ background: "#B8C9E8" }} />
              <span className="text-sm" style={{ color: "#5A6B8C" }}>Ραντεβού με γιατρό</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ background: "#D3DFF2" }} />
              <span className="text-sm" style={{ color: "#5A6B8C" }}>Συμπτώματα</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ background: "#F6DCE7" }} />
              <span className="text-sm" style={{ color: "#5A6B8C" }}>Ορόσημο</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ background: "#C9D6E8" }} />
              <span className="text-sm" style={{ color: "#5A6B8C" }}>Απλή Υπενθύμιση</span>
            </div>
          </div>
        </div>
      </div>

      <EventModal
        isOpen={showEventModal}
        onClose={() => {
          setShowEventModal(false);
          setSelectedEvent(null);
          setSelectedSlot(null);
        }}
        onSave={handleSaveEvent}
        event={selectedEvent}
        mode={modalMode}
        selectedSlot={selectedSlot}
      />

      <EventDetailsModal
        isOpen={showDetailsModal}
        onClose={() => {
          setShowDetailsModal(false);
          setSelectedEvent(null);
        }}
        event={selectedEvent}
        onEdit={handleEditEvent}
        onDelete={handleDeleteEvent}
      />

      <SymptomInfoModal
        isOpen={showSymptomInfoModal}
        onClose={() => setShowSymptomInfoModal(false)}
        symptomName={savedSymptomName}
        pregnancyWeek={pregnancyWeek}
      />
    </UserPageLayout>
  );
}

export default CalendarPage;