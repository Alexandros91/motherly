import { useState } from "react";
import ErrorMessage from "../components/user_page_components/ErrorMessage";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { profileService } from "../services/profileService";

function OnboardingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    isPregnant: null,
    isMother: null,
    lastPeriodDate: "",
    motherBirthDate: "",
    babyBirthDate: "",
    city: "",
    area: "",
    profession: "",
    interests: [],
    specialGroups: [],
  });

  const interestOptions = [
    "Διατροφή",
    "Άσκηση",
    "Ψυχική Υγεία",
    "Διαταραχές ύπνου",
    "Ανάπτυξη Μωρού",
    "Συμβουλές Γονέων",
    "Προετοιμασία Τοκετού",
    "Θηλασμός"
  ];

  const specialGroupOptions = [
    "Μητέρα για πρώτη φορά",
    "Πολύδυμη Κύηση",
    "Κύηση Υψηλού Κινδύνου",
    "Εργαζόμενη Μητέρα",
    "Μονογονέας",
    "Έφηβη Μητέρα",
    "Κύηση με εξωσωματική",
    "Παρένθετη κύηση",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleStatusChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleInterestToggle = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSpecialGroupToggle = (group) => {
    setFormData((prev) => ({
      ...prev,
      specialGroups: prev.specialGroups.includes(group)
        ? prev.specialGroups.filter((g) => g !== group)
        : [...prev.specialGroups, group],
    }));
  };

  const isStep1Valid = () => {
    if (formData.name.trim() === "") return false;
    if (formData.isPregnant === null || formData.isMother === null)
      return false;
    if (formData.isPregnant && formData.lastPeriodDate === "") return false;
    if (formData.isMother && formData.babyBirthDate === "") return false;
    return true;
  };

  const handleNext = (e) => {
    if (e) {
      e.preventDefault();
    }
    if (currentStep === 1 && !isStep1Valid()) {
      return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, 3));
  };

  const handlePrevious = (e) => {
    if (e) {
      e.preventDefault();
    }
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (currentStep !== 3) {
      return;
    }

    setIsLoading(true);

    try {
      await profileService.updateUserProfile(user.id, {
        name: formData.name,
        is_pregnant: formData.isPregnant,
        is_mother: formData.isMother,
        last_period_date: formData.lastPeriodDate || null,
        mother_birth_date: formData.motherBirthDate || null,
        baby_birth_date: formData.babyBirthDate || null,
        city: formData.city || null,
        area: formData.area || null,
        profession: formData.profession || null,
        interests: formData.interests,
        special_groups: formData.specialGroups,
        onboarding_completed: true,
      });

      navigate("/user-page");
    } catch (error) {
      console.error("Error saving profile:", error);
      setError("Σφάλμα αποθήκευσης προφίλ: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen font-sans px-4 py-12 sm:px-6 md:px-12 lg:px-20"
      style={{
        background:
          "linear-gradient(135deg, #D3DFF2 0%, #F6DCE7 50%, #D3DFF2 100%)",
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

      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1
            className="text-3xl sm:text-4xl font-light mb-2"
            style={{ color: "#4A5568" }}
          >
            Ας γνωριστούμε
          </h1>
          <p className="text-sm sm:text-base" style={{ color: "#7B8AAA" }}>
            Βήμα {currentStep} από 3
          </p>
        </div>

        <div className="mb-8">
          <div className="flex gap-2">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className="flex-1 h-2 rounded-full transition-all duration-500"
                style={{
                  background:
                    step <= currentStep
                      ? "linear-gradient(90deg, #E8B4C8 0%, #B8C9E8 100%)"
                      : "rgba(200, 200, 200, 0.3)",
                }}
              />
            ))}
          </div>
        </div>

        <div
          className="rounded-3xl shadow-xl p-6 sm:p-8"
          style={{
            background: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(10px)",
          }}
        >
          <form onSubmit={handleSubmit}>
            <ErrorMessage message={error} />
            {currentStep === 1 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2
                    className="text-xl sm:text-2xl font-light mb-2"
                    style={{ color: "#4A5568" }}
                  >
                    Βασικά Στοιχεία
                  </h2>
                  <p className="text-sm" style={{ color: "#7B8AAA" }}>
                    Χρειαζόμαστε μερικές πληροφορίες για να ξεκινήσουμε
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#5A6B8C" }}
                  >
                    Όνομα <span style={{ color: "#D4A5B9" }}>*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="π.χ. Μαρία"
                    className="w-full px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-white/70 backdrop-blur-sm border-0 outline-none text-gray-600 placeholder-gray-400 focus:bg-white focus:ring-2 transition-all duration-300 shadow-sm text-sm sm:text-base"
                    style={{
                      ringColor: "#E8B4C8",
                    }}
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-3"
                    style={{ color: "#5A6B8C" }}
                  >
                    Βρίσκεσαι σε κύηση;{" "}
                    <span style={{ color: "#D4A5B9" }}>*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleStatusChange("isPregnant", true)}
                      className={`py-3 rounded-xl font-medium transition-all duration-300 text-sm sm:text-base ${
                        formData.isPregnant === true
                          ? "shadow-lg scale-105"
                          : "opacity-60 hover:opacity-100 hover:scale-102"
                      }`}
                      style={{
                        background:
                          formData.isPregnant === true
                            ? "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)"
                            : "rgba(216, 208, 240, 0.3)",
                        color:
                          formData.isPregnant === true ? "white" : "#5A6B8C",
                      }}
                    >
                      Ναι
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange("isPregnant", false)}
                      className={`py-3 rounded-xl font-medium transition-all duration-300 text-sm sm:text-base ${
                        formData.isPregnant === false
                          ? "shadow-lg scale-105"
                          : "opacity-60 hover:opacity-100 hover:scale-102"
                      }`}
                      style={{
                        background:
                          formData.isPregnant === false
                            ? "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)"
                            : "rgba(216, 208, 240, 0.3)",
                        color:
                          formData.isPregnant === false ? "white" : "#5A6B8C",
                      }}
                    >
                      Όχι
                    </button>
                  </div>
                </div>

                {formData.isPregnant && (
                  <div>
                    <label
                      htmlFor="lastPeriodDate"
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#5A6B8C" }}
                    >
                      Πρώτη μέρα τελευταίας περιόδου{" "}
                      <span style={{ color: "#D4A5B9" }}>*</span>
                    </label>
                    <input
                      type="date"
                      id="lastPeriodDate"
                      name="lastPeriodDate"
                      value={formData.lastPeriodDate}
                      onChange={handleInputChange}
                      max={new Date().toISOString().split("T")[0]}
                      className="w-full px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-white/70 backdrop-blur-sm border-0 outline-none text-gray-600 placeholder-gray-400 focus:bg-white focus:ring-2 transition-all duration-300 shadow-sm text-sm sm:text-base"
                      style={{
                        ringColor: "#E8B4C8",
                      }}
                    />
                    <p className="text-xs mt-1" style={{ color: "#7B8AAA" }}>
                      Αυτή η ημερομηνία μας βοηθά να υπολογίσουμε την εβδομάδα
                      κύησης
                    </p>
                  </div>
                )}

                <div>
                  <label
                    className="block text-sm font-medium mb-3"
                    style={{ color: "#5A6B8C" }}
                  >
                    Είσαι ήδη μητέρα;{" "}
                    <span style={{ color: "#D4A5B9" }}>*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleStatusChange("isMother", true)}
                      className={`py-3 rounded-xl font-medium transition-all duration-300 text-sm sm:text-base ${
                        formData.isMother === true
                          ? "shadow-lg scale-105"
                          : "opacity-60 hover:opacity-100 hover:scale-102"
                      }`}
                      style={{
                        background:
                          formData.isMother === true
                            ? "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)"
                            : "rgba(216, 208, 240, 0.3)",
                        color: formData.isMother === true ? "white" : "#5A6B8C",
                      }}
                    >
                      Ναι
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange("isMother", false)}
                      className={`py-3 rounded-xl font-medium transition-all duration-300 text-sm sm:text-base ${
                        formData.isMother === false
                          ? "shadow-lg scale-105"
                          : "opacity-60 hover:opacity-100 hover:scale-102"
                      }`}
                      style={{
                        background:
                          formData.isMother === false
                            ? "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)"
                            : "rgba(216, 208, 240, 0.3)",
                        color:
                          formData.isMother === false ? "white" : "#5A6B8C",
                      }}
                    >
                      Όχι
                    </button>
                  </div>
                </div>

                {formData.isMother && (
                  <div>
                    <label
                      htmlFor="babyBirthDate"
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#5A6B8C" }}
                    >
                      Ημερομηνία τοκετού{" "}
                      <span style={{ color: "#D4A5B9" }}>*</span>
                    </label>
                    <input
                      type="date"
                      id="babyBirthDate"
                      name="babyBirthDate"
                      value={formData.babyBirthDate}
                      onChange={handleInputChange}
                      max={new Date().toISOString().split("T")[0]}
                      className="w-full px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-white/70 backdrop-blur-sm border-0 outline-none text-gray-600 placeholder-gray-400 focus:bg-white focus:ring-2 transition-all duration-300 shadow-sm text-sm sm:text-base"
                      style={{
                        ringColor: "#E8B4C8",
                      }}
                    />
                    <p className="text-xs mt-1" style={{ color: "#7B8AAA" }}>
                      Αυτή η ημερομηνία μας βοηθά να σου προσφέρουμε το κατάλληλο περιεχόμενο μετά τον τοκετό
                    </p>
                  </div>
                )}
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2
                    className="text-xl sm:text-2xl font-light mb-2"
                    style={{ color: "#4A5568" }}
                  >
                    Επιπλέον Στοιχεία
                  </h2>
                  <p className="text-sm" style={{ color: "#7B8AAA" }}>
                    Προαιρετικές πληροφορίες που βοηθούν στην εξατομίκευση
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="motherBirthDate"
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#5A6B8C" }}
                  >
                    Ημερομηνία γέννησής σου
                  </label>
                  <input
                    type="date"
                    id="motherBirthDate"
                    name="motherBirthDate"
                    value={formData.motherBirthDate}
                    onChange={handleInputChange}
                    max={new Date().toISOString().split("T")[0]}
                    className="w-full px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-white/70 backdrop-blur-sm border-0 outline-none text-gray-600 placeholder-gray-400 focus:bg-white focus:ring-2 transition-all duration-300 shadow-sm text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profession"
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#5A6B8C" }}
                  >
                    Επάγγελμα
                  </label>
                  <input
                    type="text"
                    id="profession"
                    name="profession"
                    value={formData.profession}
                    onChange={handleInputChange}
                    placeholder="π.χ. Δασκάλα"
                    className="w-full px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-white/70 backdrop-blur-sm border-0 outline-none text-gray-600 placeholder-gray-400 focus:bg-white focus:ring-2 transition-all duration-300 shadow-sm text-sm sm:text-base"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="city"
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#5A6B8C" }}
                    >
                      Πόλη κατοικίας
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="π.χ. Αθήνα"
                      className="w-full px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-white/70 backdrop-blur-sm border-0 outline-none text-gray-600 placeholder-gray-400 focus:bg-white focus:ring-2 transition-all duration-300 shadow-sm text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="area"
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#5A6B8C" }}
                    >
                      Περιοχή κατοικίας
                    </label>
                    <input
                      type="text"
                      id="area"
                      name="area"
                      value={formData.area}
                      onChange={handleInputChange}
                      placeholder="π.χ. Ηλιούπολη"
                      className="w-full px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-white/70 backdrop-blur-sm border-0 outline-none text-gray-600 placeholder-gray-400 focus:bg-white focus:ring-2 transition-all duration-300 shadow-sm text-sm sm:text-base"
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2
                    className="text-xl sm:text-2xl font-light mb-2"
                    style={{ color: "#4A5568" }}
                  >
                    Ενδιαφέροντα & Προτιμήσεις
                  </h2>
                  <p className="text-sm" style={{ color: "#7B8AAA" }}>
                    Επίλεξε ό,τι σε ενδιαφέρει
                  </p>
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-3"
                    style={{ color: "#5A6B8C" }}
                  >
                    Ενδιαφέροντα
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {interestOptions.map((interest) => (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => handleInterestToggle(interest)}
                        className={`p-3 rounded-xl font-medium transition-all duration-300 text-sm sm:text-base ${
                          formData.interests.includes(interest)
                            ? "shadow-lg scale-105"
                            : "opacity-60 hover:opacity-100 hover:scale-102"
                        }`}
                        style={{
                          background: formData.interests.includes(interest)
                            ? "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)"
                            : "rgba(216, 208, 240, 0.3)",
                          color: formData.interests.includes(interest)
                            ? "white"
                            : "#5A6B8C",
                        }}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-3"
                    style={{ color: "#5A6B8C" }}
                  >
                    Ειδικές Ομάδες
                  </label>
                  <div className="space-y-2">
                    {specialGroupOptions.map((group) => (
                      <label
                        key={group}
                        className="flex items-center p-3 rounded-xl cursor-pointer hover:bg-white/30 transition-all"
                        style={{ background: "rgba(216, 208, 240, 0.1)" }}
                      >
                        <input
                          type="checkbox"
                          checked={formData.specialGroups.includes(group)}
                          onChange={() => handleSpecialGroupToggle(group)}
                          className="w-4 h-4 rounded"
                          style={{ accentColor: "#D4A5B9" }}
                        />
                        <span
                          className="ml-3 text-sm sm:text-base"
                          style={{ color: "#5A6B8C" }}
                        >
                          {group}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-3 mt-8">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={isLoading}
                  className="flex-1 py-3 sm:py-3.5 rounded-full font-medium transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base cursor-pointer"
                  style={{
                    background: "rgba(216, 208, 240, 0.3)",
                    color: "#5A6B8C",
                  }}
                >
                  Πίσω
                </button>
              )}

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={currentStep === 1 && !isStep1Valid()}
                  className="flex-1 py-3 sm:py-3.5 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 text-sm sm:text-base cursor-pointer"
                  style={{
                    background:
                      currentStep === 1 && !isStep1Valid()
                        ? "rgba(200, 200, 200, 0.5)"
                        : "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                    color: "white",
                  }}
                >
                  Επόμενο
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 py-3 sm:py-3.5 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 text-sm sm:text-base cursor-pointer"
                  style={{
                    background:
                      "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                    color: "white",
                  }}
                >
                  {isLoading ? "Αποθήκευση..." : "Ολοκλήρωση"}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default OnboardingPage;
