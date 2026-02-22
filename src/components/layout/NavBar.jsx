import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useState } from "react";
import motherly from "../../assets/motherly-logo.png";
import NotificationBell from "../notifications/NotificationBell";

function NavBar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      setSidebarOpen(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav className="relative z-[40] px-4 py-5 sm:px-6 md:px-12 lg:px-20">
      {!isAuthenticated ? (
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img src={motherly} className="h-25 w-25" />
          </div>

          <button
            className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #E8B4C8 0%, #D4A5B9 100%)",
              color: "white",
            }}
            onClick={() => navigate("/login")}
          >
            Σύνδεση
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img src={motherly} className="h-40 w-40" />
          </div>

          <div className="hidden md:flex items-center gap-3">
            <NotificationBell />
            <button
              className="px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #E8B4C8 0%, #D4A5B9 100%)",
                color: "white",
              }}
              onClick={() => navigate("/calendar")}
            >
              Το Ημερολόγιό μου
            </button>
            <button
              className="px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #E8B4C8 0%, #D4A5B9 100%)",
                color: "white",
              }}
              onClick={() => navigate("/profile")}
            >
              Το Προφίλ μου
            </button>
            <button
              className="px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #E8B4C8 0%, #D4A5B9 100%)",
                color: "white",
              }}
              onClick={handleLogout}
            >
              Αποσύνδεση
            </button>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <NotificationBell />
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                color: "white",
              }}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

      {isAuthenticated && sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/30 md:hidden z-[250]"
            onClick={() => setSidebarOpen(false)}
          />
          <div
            className="fixed right-0 top-0 h-screen w-64 md:hidden z-[260] transform transition-transform duration-300 ease-in-out"
            style={{
              background: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(10px)",
            }}
          >
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-lg transition-all hover:bg-gray-100"
              style={{ color: "#5A6B8C" }}
            >
              <svg
                className="w-6 h-6"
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
            <div className="pt-16 px-6 space-y-4">
              <button
                onClick={() => {
                  navigate("/calendar");
                  setSidebarOpen(false);
                }}
                className="w-full px-4 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg"
                style={{
                  background:
                    "linear-gradient(135deg, #E8B4C8 0%, #D4A5B9 100%)",
                  color: "white",
                }}
              >
                Το Ημερολόγιό μου
              </button>
              <button
                onClick={() => {
                  navigate("/profile");
                  setSidebarOpen(false);
                }}
                className="w-full px-4 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg"
                style={{
                  background:
                    "linear-gradient(135deg, #E8B4C8 0%, #D4A5B9 100%)",
                  color: "white",
                }}
              >
                Το Προφίλ μου
              </button>
              <button
                onClick={handleLogout}
                className="w-full px-4 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg"
                style={{
                  background:
                    "linear-gradient(135deg, #E8B4C8 0%, #D4A5B9 100%)",
                  color: "white",
                }}
              >
                Αποσύνδεση
              </button>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}

export default NavBar;