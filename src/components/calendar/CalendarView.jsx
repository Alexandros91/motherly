import { useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import { parseDateFromString } from '../../utils/dateHelpers';
import moment from 'moment';
import 'moment/locale/el';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './CalendarView.css';

moment.locale('el');
const localizer = momentLocalizer(moment);

function CalendarView({ events, onSelectEvent, onSelectSlot }) {
  const [date, setDate] = useState(new Date());
  const [view, setView] = useState('month');

  const eventStyleGetter = (event) => {
    return {
      style: {
        backgroundColor: event.color || '#E8B4C8',
        borderRadius: '8px',
        opacity: 0.9,
        color: 'white',
        border: '0px',
        display: 'block',
        fontSize: '0.85rem',
        padding: '4px 8px'
      }
    };
  };

  const messages = {
    allDay: 'Όλη μέρα',
    previous: 'Προηγούμενο',
    next: 'Επόμενο',
    today: 'Σήμερα',
    month: 'Μήνας',
    week: 'Εβδομάδα',
    day: 'Μέρα',
    agenda: 'Ατζέντα',
    date: 'Ημερομηνία',
    time: 'Ώρα',
    event: 'Event',
    noEventsInRange: 'Δεν υπάρχουν events σε αυτό το διάστημα.',
    showMore: (total) => `+${total} περισσότερα`
  };

  const formattedEvents = events.map(event => {
    const eventDate = parseDateFromString(event.event_date);

    if (event.event_time) {
      const [hours, minutes] = event.event_time.split(':').map(Number);
      eventDate.setHours(hours, minutes, 0, 0);
    } else {
      eventDate.setHours(9, 0, 0, 0);
    }

    return {
      ...event,
      start: eventDate,
      end: eventDate,
      title: event.title
    };
  });

  const handleNavigate = (newDate) => {
    setDate(newDate);
  };

  const handleViewChange = (newView) => {
    setView(newView);
  };

  const handleDrillDown = (clickedDate) => {
    if (view === 'month') {
      onSelectSlot({ start: clickedDate });
      return;
    }

    setDate(clickedDate);
    setView('day');
  };

  return (
    <div className="calendar-container">
      <Calendar
        localizer={localizer}
        events={formattedEvents}
        startAccessor="start"
        endAccessor="end"
        messages={messages}
        eventPropGetter={eventStyleGetter}
        onSelectEvent={onSelectEvent}
        onSelectSlot={onSelectSlot}
        onDrillDown={handleDrillDown}
        selectable
        views={['month', 'week', 'day', 'agenda']}
        view={view}
        onView={handleViewChange}
        date={date}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default CalendarView;