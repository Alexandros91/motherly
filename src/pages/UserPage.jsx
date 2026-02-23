import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { profileService } from "../services/profileService";
import UserPageLayout from "../components/user_page_components/UserPageLayout";
import ProgressBar from "../components/user_page_components/ProgressBar";
import WeeklySummary from "../components/user_page_components/WeeklySummary";
import BodyChanges from "../components/user_page_components/BodyChanges";
import TipsAndAdvice from "../components/user_page_components/TipsAndAdvice";
import PregnancyCompletionModal from "../components/user_page_components/PregnancyCompletionModal";
import { weekSummaries } from "../data/weekData";
import { parseDateFromString, getTodayGreece } from "../utils/dateHelpers";
import { notificationService } from "../services/notificationService";

function UserPage() {
  const { user } = useAuth();
  const [currentWeek, setCurrentWeek] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("summary");
  const [userStatus, setUserStatus] = useState({
    isPregnant: false,
    isMother: false,
  });
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  const calculatePregnancyWeek = (lastPeriodDate) => {
    if (!lastPeriodDate) return 0;
    const lastPeriod = parseDateFromString(lastPeriodDate);
    const today = getTodayGreece();
    const diffTime = today - lastPeriod;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(diffDays / 7) + 1;
    return Math.max(1, Math.min(40, weeks));
  };

  useEffect(() => {
    const loadUserProfile = async () => {
      try {
        setIsLoading(true);
        const profileData = await profileService.getUserProfile(user.id);

        if (profileData) {
          const isPregnant = profileData.is_pregnant === true;
          const isMother = profileData.is_mother === true;

          setUserStatus({ isPregnant, isMother });

          if (isPregnant && profileData.last_period_date) {
            const week = calculatePregnancyWeek(profileData.last_period_date);
            setCurrentWeek(week);
            try {
              const weekExaminations = weekSummaries[week]?.examinations || [];
              await notificationService.createWeeklyExaminationNotification(
                user.id,
                week,
                weekExaminations,
              );
            } catch (notifError) {
              console.error("Error creating weekly notification:", notifError);
            }
          } else if (isPregnant) {
            setCurrentWeek(1);
          }
        }
      } catch (error) {
        console.error("Error loading profile:", error);
        setCurrentWeek(1);
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      loadUserProfile();
    }
  }, [user]);

  const handlePregnancyCompletion = async (becameMother) => {
    try {
      await profileService.completePregnancy(user.id, becameMother);
      setUserStatus({ isPregnant: false, isMother: becameMother });
      setShowCompletionModal(false);
    } catch (error) {
      console.error("Error completing pregnancy:", error);
    }
  };

  const tabs = [
    { id: "summary", label: "Σύνοψη εβδομάδας" },
    { id: "body", label: "Αλλαγές στο Σώμα σου" },
    { id: "tips", label: "Προτάσεις και Tips" },
  ];

  if (isLoading) {
    return (
      <UserPageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div
              className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4"
              style={{ borderColor: "#E8B4C8" }}
            />
            <p style={{ color: "#5A6B8C" }}>Φόρτωση...</p>
          </div>
        </div>
      </UserPageLayout>
    );
  }

  if (!userStatus.isPregnant && userStatus.isMother) {
    return (
      <UserPageLayout>
        <div
          className="rounded-3xl shadow-xl p-8 sm:p-12 text-center animate-fadeIn"
          style={{
            background: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(10px)",
          }}
        >
          <span className="text-6xl">👶</span>
          <h2
            className="text-2xl sm:text-3xl font-light mt-6 mb-4"
            style={{ color: "#4A5568" }}
          >
            Καλωσήρθες στον πρώτο χρόνο!
          </h2>
          <p
            className="text-base leading-relaxed mb-8 max-w-xl mx-auto"
            style={{ color: "#5A6B8C" }}
          >
            Σύντομα θα βρεις εδώ πληροφορίες και συμβουλές για κάθε μήνα του
            πρώτου χρόνου του μωρού σου.
          </p>
          <div
            className="rounded-2xl p-6 max-w-xl mx-auto"
            style={{ background: "rgba(211, 223, 242, 0.4)" }}
          >
            <p className="text-sm" style={{ color: "#7B8AAA" }}>
              🚧 Περιεχόμενο υπό κατασκευή
            </p>
          </div>
        </div>
      </UserPageLayout>
    );
  }

  if (!userStatus.isPregnant && !userStatus.isMother) {
    return (
      <UserPageLayout>
        <div
          className="rounded-3xl shadow-xl p-8 sm:p-12 text-center animate-fadeIn"
          style={{
            background: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(10px)",
          }}
        >
          <div
            className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
            }}
          >
            <span className="text-4xl">🌸</span>
          </div>
          <h2
            className="text-2xl sm:text-3xl font-light mb-4"
            style={{ color: "#4A5568" }}
          >
            Καλώς ήρθες!
          </h2>
          <p
            className="text-base sm:text-lg leading-relaxed mb-6 max-w-2xl mx-auto"
            style={{ color: "#5A6B8C" }}
          >
            Το εκπαιδευτικό περιεχόμενο για την προετοιμασία εγκυμοσύνης θα
            είναι σύντομα διαθέσιμο. Μείνε κοντά μας!
          </p>
          <div
            className="rounded-2xl p-6 max-w-xl mx-auto"
            style={{ background: "rgba(211, 223, 242, 0.4)" }}
          >
            <h3
              className="text-lg font-semibold mb-3"
              style={{ color: "#4A5568" }}
            >
              Τι θα περιλαμβάνει;
            </h3>
            <ul
              className="text-left space-y-2 text-sm sm:text-base"
              style={{ color: "#5A6B8C" }}
            >
              <li>• Προετοιμασία για εγκυμοσύνη</li>
              <li>• Συμβουλές διατροφής και τρόπου ζωής</li>
              <li>• Εκπαιδευτικό υλικό για την εγκυμοσύνη</li>
              <li>• Τι να περιμένεις κατά τη διάρκεια της εγκυμοσύνης</li>
              <li>• Πόροι και άρθρα</li>
            </ul>
          </div>
        </div>
      </UserPageLayout>
    );
  }

  return (
    <UserPageLayout>
      {showCompletionModal && (
        <PregnancyCompletionModal
          onConfirm={handlePregnancyCompletion}
          onClose={() => setShowCompletionModal(false)}
        />
      )}

      {currentWeek >= 30 && (
        <div className="flex justify-center">
          <button
            onClick={() => setShowCompletionModal(true)}
            className="px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
              color: "white",
            }}
          >
            🌸 Ολοκλήρωση Εγκυμοσύνης
          </button>
        </div>
      )}

      <ProgressBar currentWeek={currentWeek} />

      <div
        className="rounded-3xl shadow-xl p-2 sm:p-3"
        style={{
          background: "rgba(255,255,255,0.8)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div className="grid grid-cols-3 gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-2 sm:px-4 rounded-2xl font-medium transition-all duration-300 text-xs sm:text-sm flex items-center justify-center gap-1 sm:gap-2 ${
                activeTab === tab.id
                  ? "shadow-lg scale-105"
                  : "opacity-60 hover:opacity-100"
              }`}
              style={{
                background:
                  activeTab === tab.id
                    ? "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)"
                    : "rgba(216, 208, 240, 0.3)",
                color: activeTab === tab.id ? "white" : "#5A6B8C",
              }}
            >
              <span className="text-center leading-tight">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="transition-all duration-300">
        {activeTab === "summary" && <WeeklySummary currentWeek={currentWeek} />}
        {activeTab === "body" && (
          <BodyChanges
            currentWeek={currentWeek}
            weekData={weekSummaries[currentWeek]}
          />
        )}
        {activeTab === "tips" && (
          <TipsAndAdvice
            currentWeek={currentWeek}
            weekData={weekSummaries[currentWeek]}
          />
        )}
      </div>
    </UserPageLayout>
  );
}

export default UserPage;
