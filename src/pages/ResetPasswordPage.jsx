import { useState } from "react";
import ErrorMessage from "../components/user_page_components/ErrorMessage";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authService";

function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Οι κωδικοί δεν ταιριάζουν");
      return;
    }

    if (password.length < 6) {
      setError("Ο κωδικός πρέπει να έχει τουλάχιστον 6 χαρακτήρες");
      return;
    }

    setIsLoading(true);

    try {
      await authService.updatePassword(password);
      setError("Ο κωδικός άλλαξε επιτυχώς!");
      navigate("/user-page");
    } catch (error) {
      console.error('Password update error:', error);
      setError('Σφάλμα αλλαγής κωδικού: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen font-sans flex items-center justify-center px-6 py-12"
      style={{
        background: "linear-gradient(135deg, #D3DFF2 0%, #F6DCE7 50%, #D3DFF2 100%)",
      }}
    >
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

      <div className="relative z-10 w-full max-w-md">
        <div
          className="rounded-3xl shadow-2xl p-8 md:p-10"
          style={{
            background: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(10px)",
          }}
        >
          <div className="text-center mb-8">
            <h1
              className="text-3xl font-light mb-2"
              style={{ color: "#4A5568" }}
            >
              Νέος Κωδικός
            </h1>
            <p className="text-sm" style={{ color: "#7B8AAA" }}>
              Δημιούργησε έναν νέο ασφαλή κωδικό
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <ErrorMessage message={error} />
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-2"
                style={{ color: "#5A6B8C" }}
              >
                Νέος Κωδικός
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-5 py-3.5 rounded-2xl bg-white/70 backdrop-blur-sm border-0 outline-none text-gray-600 placeholder-gray-400 focus:bg-white focus:ring-2 transition-all duration-300 shadow-sm"
                required
                disabled={isLoading}
              />
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium mb-2"
                style={{ color: "#5A6B8C" }}
              >
                Επιβεβαίωση Κωδικού
              </label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-5 py-3.5 rounded-2xl bg-white/70 backdrop-blur-sm border-0 outline-none text-gray-600 placeholder-gray-400 focus:bg-white focus:ring-2 transition-all duration-300 shadow-sm"
                required
                disabled={isLoading}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                color: "white",
              }}
            >
              {isLoading ? "Αλλαγή..." : "Αλλαγή Κωδικού"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ResetPasswordPage;