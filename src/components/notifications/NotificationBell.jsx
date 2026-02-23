import { useState, useEffect, useRef } from "react";
import { notificationService } from "../../services/notificationService";
import { useAuth } from "../../hooks/useAuth";
import EventDetailsModal from "../calendar/EventDetailsModal";

function NotificationBell() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const dropdownRef = useRef(null);

  const loadNotifications = async () => {
    try {
      const dueNotifications = await notificationService.getDueNotifications(
        user.id,
      );
      setNotifications(dueNotifications);
      setUnreadCount(dueNotifications.filter((n) => !n.is_read).length);
    } catch (error) {
      console.error("Error loading notifications:", error);
    }
  };

  useEffect(() => {
    if (user) {
      loadNotifications();
      const interval = setInterval(loadNotifications, 60000);
      return () => clearInterval(interval);
    }
  }, [user]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNotificationClick = async (notification) => {
    try {
      await notificationService.markAsRead(notification.id);
      await loadNotifications();
      if (notification.event_id && notification.calendar_events) {
        setSelectedEvent({
          id: notification.event_id,
          ...notification.calendar_events,
        });
      }
      setIsOpen(false);
    } catch (error) {
      console.error("Error handling notification click:", error);
    }
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      await notificationService.markAsRead(notificationId);
      await loadNotifications();
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  const handleDeleteNotification = async (notificationId) => {
    try {
      await notificationService.deleteNotification(notificationId);
      await loadNotifications();
    } catch (error) {
      console.error("Error deleting notification:", error);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await notificationService.markAllAsRead(user.id);
      await loadNotifications();
    } catch (error) {
      console.error("Error marking all as read:", error);
    }
  };

  const handleClearAll = async () => {
    try {
      await notificationService.clearAllNotifications(user.id);
      setNotifications([]);
      setUnreadCount(0);
      setIsOpen(false);
    } catch (error) {
      console.error("Error clearing notifications:", error);
    }
  };

  const formatNotificationTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "Τώρα";
    if (diffMins < 60) return `Πριν ${diffMins} λεπτά`;
    if (diffHours < 24) return `Πριν ${diffHours} ώρες`;
    return `Πριν ${diffDays} μέρες`;
  };

  return (
    <div className="relative z-[100]" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg transition-all duration-300 hover:scale-110"
        style={{
          background: isOpen ? "rgba(232, 180, 200, 0.2)" : "transparent",
        }}
        aria-label="Notifications"
      >
        <svg
          className="w-6 h-6"
          style={{ color: "#5A6B8C" }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        {unreadCount > 0 && (
          <span
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white animate-pulse"
            style={{
              background: "linear-gradient(135deg, #E8B4C8 0%, #D4A5B9 100%)",
              fontSize: "0.7rem",
            }}
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl shadow-2xl overflow-hidden animate-fadeIn"
          style={{
            background: "rgba(255,255,255,0.98)",
            backdropFilter: "blur(10px)",
            maxHeight: "500px",
            top: "100%",
            zIndex: 9999,
          }}
        >
          <div
            className="px-4 py-3 flex justify-between items-center border-b"
            style={{ borderColor: "rgba(211, 223, 242, 0.3)" }}
          >
            <h3 className="font-semibold" style={{ color: "#4A5568" }}>
              Ειδοποιήσεις
            </h3>
            {notifications.length > 0 && (
              <div className="flex gap-2">
                <button
                  onClick={handleMarkAllAsRead}
                  className="text-xs hover:underline transition-all"
                  style={{ color: "#8FA4C4" }}
                >
                  Όλα διαβασμένα
                </button>
                <button
                  onClick={handleClearAll}
                  className="text-xs hover:underline transition-all"
                  style={{ color: "#D4A5B9" }}
                >
                  Καθαρισμός όλων
                </button>
              </div>
            )}
          </div>

          <div className="overflow-y-auto" style={{ maxHeight: "400px" }}>
            {notifications.length === 0 ? (
              <div className="p-8 text-center">
                <div
                  className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(211, 223, 242, 0.3)" }}
                >
                  <svg
                    className="w-8 h-8"
                    style={{ color: "#8FA4C4" }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                </div>
                <p className="text-sm" style={{ color: "#7B8AAA" }}>
                  Δεν έχεις νέες ειδοποιήσεις
                </p>
              </div>
            ) : (
              <div
                className="divide-y"
                style={{ borderColor: "rgba(211, 223, 242, 0.2)" }}
              >
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="p-4 hover:bg-gray-50 transition-all cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-2 h-2 rounded-full mt-2 flex-shrink-0 cursor-pointer"
                        style={{
                          background: notification.is_read
                            ? "transparent"
                            : "#E8B4C8",
                        }}
                        onClick={() => handleNotificationClick(notification)}
                      />
                      <div
                        className="flex-1 min-w-0 cursor-pointer"
                        onClick={() => handleNotificationClick(notification)}
                      >
                        <p
                          className="text-sm font-medium mb-1"
                          style={{ color: "#4A5568" }}
                        >
                          {notification.message}
                        </p>
                        {notification.calendar_events && (
                          <p
                            className="text-xs mb-1"
                            style={{ color: "#7B8AAA" }}
                          >
                            {new Date(
                              notification.calendar_events.event_date,
                            ).toLocaleDateString("el-GR")}
                            {notification.calendar_events.event_time &&
                              ` - ${notification.calendar_events.event_time.substring(0, 5)}`}
                          </p>
                        )}
                        <p className="text-xs" style={{ color: "#8FA4C4" }}>
                          {formatNotificationTime(
                            notification.notification_time,
                          )}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                        {!notification.is_read && (
                          <button
                            onClick={() => handleMarkAsRead(notification.id)}
                            className="p-1 rounded-lg transition-all hover:bg-gray-100"
                            title="Σήμανση ως αναγνωσμένο"
                          >
                            <svg
                              className="w-4 h-4"
                              style={{ color: "#8FA4C4" }}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                          </button>
                        )}
                        <button
                          onClick={() =>
                            handleDeleteNotification(notification.id)
                          }
                          className="p-1 rounded-lg transition-all hover:bg-gray-100"
                          title="Διαγραφή"
                        >
                          <svg
                            className="w-4 h-4"
                            style={{ color: "#D4A5B9" }}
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
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <EventDetailsModal
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        event={selectedEvent}
        onEdit={() => setSelectedEvent(null)}
        onDelete={() => setSelectedEvent(null)}
      />
    </div>
  );
}

export default NotificationBell;
