import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import pregnantImg from '../assets/pregnantBelly.png'

function LandingPage({ savedEmail, setSavedEmail }) {
  const navigate = useNavigate("");

  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate("/user-page");
    }
  }, [isAuthenticated, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen font-sans flex items-center justify-center">
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-96 h-96 rounded-full opacity-30 blur-3xl animate-pulse"
          style={{
            background: "#F6DCE7",
            top: "10%",
            left: "-5%",
            animationDuration: "8s",
          }}
        />
        <div
          className="absolute w-80 h-80 rounded-full opacity-25 blur-3xl animate-pulse"
          style={{
            background: "#D3DFF2",
            bottom: "10%",
            right: "-5%",
            animationDuration: "10s",
            animationDelay: "2s",
          }}
        />
      </div>

      <main className="relative z-10 px-6 md:px-12 lg:px-20 pt-12 md:pt-20 pb-20 select-none">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <h1
                className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-6"
                style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
              >
                Κάθε βήμα της
                <span
                  className="block font-normal mt-2"
                  style={{
                    background:
                      "linear-gradient(135deg, #D4A5B9 0%, #8FA4C4 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  εγκυμοσύνης σου
                </span>
              </h1>

              <p
                className="text-lg md:text-xl mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0"
                style={{ color: "#6B7B9A" }}
              >
                Ενημέρωση, υποστήριξη και σύνδεση με ειδικούς. Όλα σε ένα μέρος,
                δίπλα σου.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0">
                <input
                  type="email"
                  value={savedEmail}
                  onChange={(e) => setSavedEmail(e.target.value)}
                  placeholder="Το email σου"
                  className="flex-1 px-5 py-3.5 rounded-full bg-white/70 backdrop-blur-sm border-0 outline-none text-gray-600 placeholder-gray-400 focus:bg-white/90 transition-all duration-300 shadow-sm"
                />
                <button
                  className="px-8 py-3.5 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl whitespace-nowrap cursor-pointer"
                  style={{
                    background:
                      "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                    color: "white", 
                  }}
                  onClick={() => navigate("/register")}
                >
                  Ξεκίνα δωρεάν
                </button>
              </div>

              <p className="text-sm mt-4" style={{ color: "#9AA3B8" }}>
                Χωρίς δεσμεύσεις. Χωρίς spam.
              </p>
            </div>

            <div className="flex justify-center lg:justify-end">
              <img
                src={pregnantImg}
                alt="Pregnancy Journey"
                className="w-full max-w-md h-auto object-cover"
                style={{
                  borderRadius: '20px',
                  maxHeight: '60vh'
                }}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 select-none">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm" style={{ color: "#9AA3B8" }}>
            © 2025 Motherly
          </p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
