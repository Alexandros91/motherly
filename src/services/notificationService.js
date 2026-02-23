import { supabase } from "../config/supabaseClient";

export const notificationService = {
  getUnreadNotifications: async (userId) => {
    const { data, error } = await supabase
      .from("notifications")
      .select(
        `
        *,
        calendar_events (*)
      `,
      )
      .eq("user_id", userId)
      .eq("is_read", false)
      .order("notification_time", { ascending: false });

    if (error) throw error;
    return data;
  },

  getAllNotifications: async (userId, limit = 50) => {
    const { data, error } = await supabase
      .from("notifications")
      .select(
        `
        *,
        calendar_events (*)
      `,
      )
      .eq("user_id", userId)
      .order("notification_time", { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data;
  },

  markAsRead: async (notificationId) => {
    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("id", notificationId);

    if (error) throw error;
  },

  markAllAsRead: async (userId) => {
    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("user_id", userId)
      .eq("is_read", false);

    if (error) throw error;
  },

  deleteNotification: async (notificationId) => {
    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("id", notificationId);

    if (error) throw error;
  },

  clearAllNotifications: async (userId) => {
    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("user_id", userId);

    if (error) throw error;
  },

  createNotification: async (userId, eventId, event) => {
    // Note: This function is now mostly handled by database trigger
    // Keep it for backwards compatibility and manual notification creation
    const eventDateTime = new Date(
      `${event.event_date}T${event.event_time || "09:00:00"}`,
    );
    const notificationTime = new Date(eventDateTime);
    notificationTime.setMinutes(
      notificationTime.getMinutes() - event.notification_minutes_before,
    );

    const { data, error } = await supabase
      .from("notifications")
      .insert({
        user_id: userId,
        event_id: eventId,
        message: `Υπενθύμιση: ${event.title}`,
        notification_time: notificationTime.toISOString(),
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  updateNotification: async (eventId, event) => {
    // Note: This is now handled by database trigger
    // This function exists for manual updates if needed
    const eventDateTime = new Date(
      `${event.event_date}T${event.event_time || "09:00:00"}`,
    );
    const notificationTime = new Date(eventDateTime);
    notificationTime.setMinutes(
      notificationTime.getMinutes() - event.notification_minutes_before,
    );

    const { data, error } = await supabase
      .from("notifications")
      .update({
        message: `Υπενθύμιση: ${event.title}`,
        notification_time: notificationTime.toISOString(),
        is_read: false,
      })
      .eq("event_id", eventId)
      .select();

    if (error) throw error;
    return data;
  },

  deleteNotificationByEventId: async (eventId) => {
    // Note: This is now handled by database trigger on CASCADE DELETE
    // This function exists for manual deletion if needed
    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("event_id", eventId);

    if (error) throw error;
  },

  getDueNotifications: async (userId) => {
    const now = new Date().toISOString();

    const { data, error } = await supabase
      .from("notifications")
      .select(
        `
        *,
        calendar_events (*)
      `,
      )
      .eq("user_id", userId)
      .lte("notification_time", now)
      .order("notification_time", { ascending: false });

    if (error) throw error;
    return data;
  },

  createWeeklyExaminationNotification: async (userId, week, examinations) => {
    const message =
      examinations.length > 0
        ? `Εβδομάδα ${week}: ${examinations.map((e) => e.name).join(", ")}`
        : `Εβδομάδα ${week}: Δεν υπάρχει προγραμματισμένη εξέταση αυτή την εβδομάδα.`;

    const { error } = await supabase.from("notifications").upsert(
      {
        user_id: userId,
        event_id: null,
        message,
        notification_time: new Date().toISOString(),
      },
      { onConflict: "user_id,message", ignoreDuplicates: true },
    );

    if (error) throw error;
  },
};
