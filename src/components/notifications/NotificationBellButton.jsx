function NotificationBellButton({ isOpen, unreadCount, onClick }) {
  return (
    <button
      onClick={onClick}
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
  );
}

export default NotificationBellButton;