import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import AuthProvider from "./context/AuthProvider";
import NavBar from "./components/layout/NavBar";
import RoleProtectedRoute from "./components/auth/RoleProtectedRoute";
import LandingPage from "./pages/LandingPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import OnboardingPage from "./pages/OnboardingPage";
import UserPage from "./pages/UserPage";
import ProfilePage from "./pages/ProfilePage";
import GoogleCallback from "./components/auth/GoogleCallback";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import CalendarPage from "./pages/CalendarPage";

function AppContent() {
  const [savedEmail, setSavedEmail] = useState("");

  return (
    <div
      style={{
        background:
          "linear-gradient(135deg, #D3DFF2 0%, #F6DCE7 50%, #D3DFF2 100%)",
      }}
    >
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              savedEmail={savedEmail}
              setSavedEmail={setSavedEmail}
            />
          }
        />
        <Route
          path="/register"
          element={<RegisterPage savedEmail={savedEmail} />}
        />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/auth/callback" element={<GoogleCallback />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        <Route
          path="/onboarding"
          element={
            <RoleProtectedRoute>
              <OnboardingPage />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/user-page"
          element={
            <RoleProtectedRoute>
              <UserPage />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/calendar"
          element={
            <RoleProtectedRoute>
              <CalendarPage />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <RoleProtectedRoute>
              <ProfilePage />
            </RoleProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
