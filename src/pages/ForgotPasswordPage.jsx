import { useState } from "react";
import ErrorMessage from "../components/user_page_components/ErrorMessage";
import { Link } from "react-router-dom";
import { authService } from "../services/authService";

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const emailExists = await authService.checkEmailExists(email);
      
      if (emailExists) {
        await authService.requestPasswordReset(email);
      }
      
      setEmailSent(true);
    } catch (error) {
      console.error('Password reset error:', error);
      setError('Σφάλμα αποστολής email: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (emailSent) {
    return (
      <div
        className="min-h-screen font-sans flex items-center justify-center px-6 py-12"
        style={{
          background: "linear-gradient(135deg, #D3DFF2 0%, #F6DCE7 50%, #D3DFF2 100%)",
        }}
      >
        <div className="relative z-10 w-full max-w-md">
          <div
            className="rounded-3xl shadow-2xl p-8 md:p-10 text-center"
            style={{
              background: "rgba(255,255,255,0.8)",
              backdropFilter: "blur(10px)",
            }}
          >
            <div className="text-6xl mb-4">✅</div>
            <h1
              className="text-2xl font-light mb-4"
              style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
            >
              Αίτημα Εστάλη
            </h1>
            <p className="text-base mb-6" style={{ color: "#7B8AAA" }}>
              Αν υπάρχει λογαριασμός με αυτό το email ({email}), θα λάβεις οδηγίες επαναφοράς κωδικού.
            </p>
            <Link
              to="/login"
              className="inline-block px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl"
              style={{
                background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                color: "white",
              }}
            >
              Επιστροφή στη Σύνδεση
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
              style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
            >
              Ξέχασες τον κωδικό;
            </h1>
            <p className="text-sm" style={{ color: "#7B8AAA" }}>
              Θα σου στείλουμε οδηγίες επαναφοράς
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <ErrorMessage message={error} />
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-2"
                style={{ color: "#5A6B8C" }}
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="to-email-sou@example.com"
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
              {isLoading ? "Αποστολή..." : "Αποστολή Email"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="text-sm hover:underline transition-all duration-200"
              style={{ color: "#8FA4C4" }}
            >
              ← Επιστροφή στη σύνδεση
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;