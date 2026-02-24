function NotificationItem({ notification, onNotificationClick, onMarkAsRead, onDelete }) {
  return (
    <div className="p-4 hover:bg-gray-50 transition-all cursor-pointer">
      <div className="flex items-start gap-3">
        <div
          className="w-2 h-2 rounded-full mt-2 flex-shrink-0 cursor-pointer"
          style={{
            background: notification.is_read ? "transparent" : "#E8B4C8",
          }}
          onClick={() => onNotificationClick(notification)}
        />
        <div
          className="flex-1 min-w-0 cursor-pointer"
          onClick={() => onNotificationClick(notification)}
        >
          <p className="text-sm font-medium mb-1" style={{ color: "#4A5568" }}>
            {notification.message}
          </p>
          {notification.calendar_events && (
            <p className="text-xs mb-1" style={{ color: "#7B8AAA" }}>
              {new Date(notification.calendar_events.event_date).toLocaleDateString("el-GR")}
              {notification.calendar_events.event_time &&
                ` - ${notification.calendar_events.event_time.substring(0, 5)}`}
            </p>
          )}
          <p className="text-xs" style={{ color: "#8FA4C4" }}>
            {notification.formattedTime}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0 ml-2">
          {!notification.is_read && (
            <button
              onClick={() => onMarkAsRead(notification.id)}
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          )}
          <button
            onClick={() => onDelete(notification.id)}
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotificationItem;