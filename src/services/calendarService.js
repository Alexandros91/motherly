import { supabase } from "../config/supabaseClient";
import { formatDateToLocal, parseDateFromString } from '../utils/dateHelpers';

export const calendarService = {
  getUserEvents: async (userId) => {
    const { data, error } = await supabase
      .from('calendar_events')
      .select('*')
      .eq('user_id', userId)
      .order('event_date', { ascending: true });

    if (error) throw error;
    return data;
  },

  createEvent: async (userId, eventData) => {
    const { data, error } = await supabase
      .from('calendar_events')
      .insert({
        user_id: userId,
        title: eventData.title,
        description: eventData.description,
        location: eventData.location || null,
        event_date: eventData.event_date,
        event_time: (eventData.event_type === 'social' || eventData.event_type === 'doctor_appointment' || eventData.event_type === 'reminder') ? eventData.event_time : null,
        event_end_time: eventData.event_end_time || null,
        all_day: eventData.all_day || false,
        event_type: eventData.event_type,
        color: eventData.color || '#E8B4C8',
        is_system_generated: eventData.is_system_generated || false,
        notification_minutes_before: eventData.notification_minutes_before !== null && eventData.notification_minutes_before !== undefined
          ? eventData.notification_minutes_before
          : null
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  updateEvent: async (eventId, eventData) => {
    const { data, error } = await supabase
      .from('calendar_events')
      .update({
        title: eventData.title,
        description: eventData.description,
        location: eventData.location || null,
        event_date: eventData.event_date,
        event_time: (eventData.event_type === 'social' || eventData.event_type === 'doctor_appointment' || eventData.event_type === 'reminder') ? eventData.event_time : null,
        event_end_time: eventData.event_end_time || null,
        all_day: eventData.all_day || false,
        event_type: eventData.event_type,
        color: eventData.color,
        notification_minutes_before: eventData.notification_minutes_before !== null && eventData.notification_minutes_before !== undefined
          ? eventData.notification_minutes_before
          : null,
        updated_at: new Date()
      })
      .eq('id', eventId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  deleteEvent: async (eventId) => {
    const { error } = await supabase
      .from('calendar_events')
      .delete()
      .eq('id', eventId);

    if (error) throw error;
  },

  generateAutomaticEvents: async (userId, lastPeriodDate) => {
    const events = [];
    const startDate = parseDateFromString(lastPeriodDate);

    // Τέλος 1ου Τριμήνου (13 εβδομάδες)
    const trimester1End = new Date(startDate);
    trimester1End.setDate(trimester1End.getDate() + (13 * 7));
    events.push({
      title: "Τέλος 1ου Τριμήνου",
      description: "Συγχαρητήρια! Ολοκληρώσατε το πρώτο τρίμηνο",
      event_date: formatDateToLocal(trimester1End),
      event_type: 'milestone',
      color: '#B8C9E8',
      is_system_generated: true
    });

    // Τέλος 2ου Τριμήνου (27 εβδομάδες)
    const trimester2End = new Date(startDate);
    trimester2End.setDate(trimester2End.getDate() + (27 * 7));
    events.push({
      title: "Τέλος 2ου Τριμήνου",
      description: "Μπήκατε στο τελευταίο τρίμηνο!",
      event_date: formatDateToLocal(trimester2End),
      event_type: 'milestone',
      color: '#B8C9E8',
      is_system_generated: true
    });

    // Προβλεπόμενη Γέννηση (40 εβδομάδες)
    const dueDate = new Date(startDate);
    dueDate.setDate(dueDate.getDate() + (40 * 7));
    events.push({
      title: "Προβλεπόμενη Ημερομηνία Γέννησης",
      description: "Η εκτιμώμενη ημερομηνία γέννησης του μωρού σας",
      event_date: formatDateToLocal(dueDate),
      event_type: 'milestone',
      color: '#F6DCE7',
      is_system_generated: true
    });

    for (const event of events) {
      await calendarService.createEvent(userId, event);
    }

    return events;
  }
};