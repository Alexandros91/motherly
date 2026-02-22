function ErrorMessage({ message, type = "error" }) {
  if (!message) return null;

  const styles = {
    error: {
      bg: "rgba(244, 67, 54, 0.08)",
      border: "1px solid rgba(244, 67, 54, 0.2)",
      iconColor: "#d32f2f",
      textColor: "#c62828"
    },
    success: {
      bg: "rgba(76, 175, 80, 0.08)",
      border: "1px solid rgba(76, 175, 80, 0.2)",
      iconColor: "#388e3c",
      textColor: "#2e7d32"
    },
    info: {
      bg: "rgba(33, 150, 243, 0.08)",
      border: "1px solid rgba(33, 150, 243, 0.2)",
      iconColor: "#1976d2",
      textColor: "#1565c0"
    }
  };

  const currentStyle = styles[type] || styles.error;

  const icons = {
    error: (
      <svg
        className="w-5 h-5 flex-shrink-0 mt-0.5"
        style={{ color: currentStyle.iconColor }}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    success: (
      <svg
        className="w-5 h-5 flex-shrink-0 mt-0.5"
        style={{ color: currentStyle.iconColor }}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    info: (
      <svg
        className="w-5 h-5 flex-shrink-0 mt-0.5"
        style={{ color: currentStyle.iconColor }}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    )
  };

  return (
    <div
      className="flex items-start gap-3 p-4 rounded-2xl animate-fadeIn mb-4"
      style={{
        background: currentStyle.bg,
        border: currentStyle.border
      }}
    >
      {icons[type] || icons.error}
      <p className="text-sm leading-relaxed" style={{ color: currentStyle.textColor }}>
        {message}
      </p>
    </div>
  );
}

export default ErrorMessage;