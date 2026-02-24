import { useState, useEffect, useCallback } from "react";
import ErrorMessage from "../components/user_page_components/ErrorMessage";
import { useAuth } from "../hooks/useAuth";
import { profileService } from "../services/profileService";
import ProfileView from "../components/profile/ProfileView";
import ProfileEdit from "../components/profile/ProfileEdit";
import PregnancyEndedModal from "../components/user_page_components/PregnancyEndedModal";

function ProfilePage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [showPregnancyEndedModal, setShowPregnancyEndedModal] = useState(false);

  const loadProfile = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await profileService.getUserProfile(user.id);
      setProfileData(data);
    } catch (err) {
      console.error("Error loading profile:", err);
      setError("Σφάλμα φόρτωσης προφίλ");
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadProfile();
  }, [user, loadProfile]);


  const handleSave = async (updatedData) => {
    try {
      setIsSaving(true);
      const wasPregnant = profileData?.is_pregnant === true;
      const isNowNotPregnant = updatedData.is_pregnant === false;

      await profileService.updateUserProfile(user.id, updatedData);
      setProfileData((prev) => ({
        ...prev,
        ...updatedData,
        name: updatedData.first_name,
      }));
      setIsEditing(false);
      setError("Το προφίλ ενημερώθηκε επιτυχώς!");

      if (wasPregnant && isNowNotPregnant) {
        setShowPregnancyEndedModal(true);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      setError("Σφάλμα ενημέρωσης προφίλ");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  if (isLoading) {
    return (
      <div
        className="min-h-screen font-sans flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, #D3DFF2 0%, #F6DCE7 50%, #D3DFF2 100%)",
        }}
      >
        <div className="text-center">
          <div
            className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4"
            style={{ borderColor: "#E8B4C8" }}
          />
          <p style={{ color: "#5A6B8C" }}>Φόρτωση...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen font-sans px-4 py-12 sm:px-6 md:px-12 lg:px-20"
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

      <div className="relative z-10 max-w-3xl mx-auto">
        <ErrorMessage message={error} type={error.includes("επιτυχ") ? "success" : "error"} />

        {isEditing ? (
          <ProfileEdit
            profileData={profileData}
            onSave={handleSave}
            onCancel={handleCancel}
            isSaving={isSaving}
          />
        ) : (
          <ProfileView
            profileData={profileData}
            onEdit={() => setIsEditing(true)}
          />
        )}
      </div>

      {showPregnancyEndedModal && (
        <PregnancyEndedModal onClose={() => setShowPregnancyEndedModal(false)} />
      )}
    </div>
  );
}

export default ProfilePage;