import NotificationItem from "./NotificationItem";

function NotificationDropdown({ notifications, onNotificationClick, onMarkAsRead, onDelete, onMarkAllAsRead, onClearAll }) {
  return (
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
              onClick={onMarkAllAsRead}
              className="text-xs hover:underline transition-all"
              style={{ color: "#8FA4C4" }}
            >
              Όλα διαβασμένα
            </button>
            <button
              onClick={onClearAll}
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
          <div className="divide-y" style={{ borderColor: "rgba(211, 223, 242, 0.2)" }}>
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onNotificationClick={onNotificationClick}
                onMarkAsRead={onMarkAsRead}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default NotificationDropdown;