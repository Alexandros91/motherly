import { useState, useEffect, useRef, useCallback } from "react";
import { notificationService } from "../../services/notificationService";
import { useAuth } from "../../hooks/useAuth";
import EventDetailsModal from "../calendar/EventDetailsModal";
import NotificationBellButton from "./NotificationBellButton";
import NotificationDropdown from "./NotificationDropdown";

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

function NotificationBell() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const dropdownRef = useRef(null);

  const loadNotifications = useCallback(async () => {
    try {
      const dueNotifications = await notificationService.getDueNotifications(user.id);
      const formatted = dueNotifications.map((n) => ({
        ...n,
        formattedTime: formatNotificationTime(n.notification_time),
      }));
      setNotifications(formatted);
      setUnreadCount(formatted.filter((n) => !n.is_read).length);
    } catch (error) {
      console.error("Error loading notifications:", error);
    }
  }, [user]);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (user) {
      loadNotifications();
      const interval = setInterval(loadNotifications, 60000);
      return () => clearInterval(interval);
    }
  }, [user, loadNotifications]);
  /* eslint-enable react-hooks/set-state-in-effect */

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
        setSelectedEvent({ id: notification.event_id, ...notification.calendar_events });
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

  return (
    <div className="relative z-[100]" ref={dropdownRef}>
      <NotificationBellButton
        isOpen={isOpen}
        unreadCount={unreadCount}
        onClick={() => setIsOpen(!isOpen)}
      />
      {isOpen && (
        <NotificationDropdown
          notifications={notifications}
          onNotificationClick={handleNotificationClick}
          onMarkAsRead={handleMarkAsRead}
          onDelete={handleDeleteNotification}
          onMarkAllAsRead={handleMarkAllAsRead}
          onClearAll={handleClearAll}
        />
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