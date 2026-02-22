import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import ErrorMessage from "../components/user_page_components/ErrorMessage";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const { login, signInWithGoogle } = useAuth();

  const handleGoogleSignIn = async () => {
    try {
      setError("");
      await signInWithGoogle();
    } catch (error) {
      console.error('Google sign-in error:', error);
      setError('Αποτυχία σύνδεσης με Google');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await login(email, password);
    } catch (error) {
      console.log('Login error:', error);

      if (error.message === 'Invalid login credentials') {
        setError('Λάθος email ή κωδικός');
      } else if (error.message === 'Email not confirmed') {
        setError('Μη έγκυρο email');
      } else if (error.message?.includes('User not found')) {
        setError('Δεν βρέθηκε χρήστης με αυτό το email');
      } else {
        setError('Σφάλμα σύνδεσης: ' + error.message);
      }

      setPassword('');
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
              Καλωσήρθες πίσω
            </h1>
            <p className="text-sm" style={{ color: "#7B8AAA" }}>
              Συνδέσου για να συνεχίσεις το ταξίδι σου
            </p>
          </div>

          {/* Form */}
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
                style={{ focusRingColor: "#B8C9E8" }}
                required
                disabled={isLoading}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-2"
                style={{ color: "#5A6B8C" }}
              >
                Κωδικός Πρόσβασης
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="*******"
                className="w-full px-5 py-3.5 rounded-2xl bg-white/70 backdrop-blur-sm border-0 outline-none text-gray-600 placeholder-gray-400 focus:bg-white focus:ring-2 transition-all duration-300 shadow-sm"
                style={{ focusRingColor: "#B8C9E8" }}
                required
                disabled={isLoading}
              />
            </div>

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm hover:underline transition-all duration-200"
                style={{ color: "#8FA4C4" }}
              >
                Ξέχασες τον κωδικό;
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                color: "white",
              }}
            >
              {isLoading ? "Σύνδεση..." : "Σύνδεση"}
            </button>
          </form>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className="mt-3 w-full py-3.5 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl bg-black text-white disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Συνδεση με Google
          </button>

          <div className="mt-6 text-center">
            <p className="text-sm" style={{ color: "#7B8AAA" }}>
              Δεν έχεις λογαριασμό;{" "}
              <Link
                to="/register"
                className="font-medium hover:underline transition-all duration-200"
                style={{ color: "#D4A5B9" }}
              >
                Εγγραφή
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;