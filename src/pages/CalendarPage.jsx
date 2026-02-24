import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../hooks/useAuth";
import { calendarService } from "../services/calendarService";
import { profileService } from "../services/profileService";
import UserPageLayout from "../components/user_page_components/UserPageLayout";
import CalendarHeader from "../components/calendar/CalendarHeader";
import CalendarLegend from "../components/calendar/CalendarLegend";
import EventModal from "../components/calendar/EventModal";
import EventDetailsModal from "../components/calendar/EventDetailsModal";
import SymptomInfoModal from "../components/calendar/SymptomInfoModal";
import { formatDateToLocal } from "../utils/dateHelpers";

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

  const loadEvents = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await calendarService.getUserEvents(user.id);
      setEvents(data);
    } catch (err) {
      console.error("Error loading events:", err);
      setError("Σφάλμα φόρτωσης events");
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  const loadPregnancyWeek = useCallback(async () => {
    try {
      const profileData = await profileService.getUserProfile(user.id);
      if (profileData && profileData.last_period_date) {
        const lastPeriod = new Date(profileData.last_period_date);
        const diffDays = Math.floor((new Date() - lastPeriod) / (1000 * 60 * 60 * 24));
        const week = Math.max(1, Math.min(40, Math.floor(diffDays / 7) + 1));
        setPregnancyWeek(week);
      }
    } catch (err) {
      console.error("Error loading pregnancy week:", err);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadEvents();
      loadPregnancyWeek();
    }
  }, [user, loadEvents, loadPregnancyWeek]);

  useEffect(() => {
    if (location.state?.openEventId && events.length > 0) {
      const eventToOpen = events.find((e) => e.id === location.state.openEventId);
      if (eventToOpen) {
        setSelectedEvent(eventToOpen);
        setShowDetailsModal(true);
        window.history.replaceState({}, document.title);
      }
    }
  }, [events]);

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setShowDetailsModal(true);
  };

  const handleSelectSlot = (slotInfo) => {
    setSelectedSlot({ event_date: formatDateToLocal(slotInfo.start) });
    setModalMode("create");
    setSelectedEvent(null);
    setShowEventModal(true);
  };

  const handleNewEvent = () => {
    setModalMode("create");
    setSelectedEvent(null);
    setSelectedSlot(null);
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
    } catch (err) {
      console.error("Error saving event:", err);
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
    } catch (err) {
      console.error("Error deleting event:", err);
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
        <CalendarHeader
          events={events}
          error={error}
          onNewEvent={handleNewEvent}
          onSelectEvent={handleSelectEvent}
          onSelectSlot={handleSelectSlot}
        />
        <CalendarLegend />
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