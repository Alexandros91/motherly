import { useState } from "react";

function ProfileEdit({ profileData, onSave, onCancel, isSaving }) {
  const [formData, setFormData] = useState({
    first_name: profileData?.name || "",
    city: profileData?.city || "",
    area: profileData?.area || "",
    mother_birth_date: profileData?.mother_birth_date || "",
    profession: profileData?.profession || "",
    interests: profileData?.interests || [],
    special_groups: profileData?.special_groups || [],
    last_period_date: profileData?.last_period_date || "",
    is_pregnant: profileData?.is_pregnant || false,
    is_mother: profileData?.is_mother || false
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
      special_groups: prev.special_groups.includes(group)
        ? prev.special_groups.filter((g) => g !== group)
        : [...prev.special_groups, group],
    }));
  };

  const handlePregnancyToggle = (e) => {
    const checked = e.target.checked;
    setFormData((prev) => ({
      ...prev,
      is_pregnant: checked,
      last_period_date: checked ? prev.last_period_date : "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div
      className="rounded-3xl shadow-xl p-6 sm:p-8"
      style={{
        background: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(10px)",
      }}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="first_name"
              className="block text-sm font-medium mb-2"
              style={{ color: "#5A6B8C" }}
            >
              Όνομα
            </label>
            <input
              type="text"
              id="first_name"
              name="first_name"
              value={formData.first_name}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
              disabled={isSaving}
            />
          </div>

          <div>
            <label
              htmlFor="mother_birth_date"
              className="block text-sm font-medium mb-2"
              style={{ color: "#5A6B8C" }}
            >
              Ημερομηνία Γέννησής σου
            </label>
            <input
              type="date"
              id="mother_birth_date"
              name="mother_birth_date"
              value={formData.mother_birth_date}
              onChange={handleInputChange}
              max={new Date().toISOString().split("T")[0]}
              className="w-full px-4 py-2.5 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
              disabled={isSaving}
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
              className="w-full px-4 py-2.5 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
              disabled={isSaving}
            />
          </div>

          <div>
            <label
              htmlFor="city"
              className="block text-sm font-medium mb-2"
              style={{ color: "#5A6B8C" }}
            >
              Πόλη
            </label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
              disabled={isSaving}
            />
          </div>

          <div>
            <label
              htmlFor="area"
              className="block text-sm font-medium mb-2"
              style={{ color: "#5A6B8C" }}
            >
              Περιοχή
            </label>
            <input
              type="text"
              id="area"
              name="area"
              value={formData.area}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
              disabled={isSaving}
            />
          </div>
        </div>

        <div
          className="rounded-2xl p-4 space-y-4"
          style={{ background: "rgba(211,223,242,0.2)", border: "1px solid rgba(184,201,232,0.4)" }}
        >
          {profileData?.is_pregnant ? (
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={!formData.is_pregnant}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    is_pregnant: !e.target.checked,
                    last_period_date: e.target.checked ? "" : prev.last_period_date,
                  }))
                }
                disabled={isSaving}
                className="w-4 h-4 rounded"
                style={{ accentColor: "#D4A5B9" }}
              />
              <span className="text-sm" style={{ color: "#5A6B8C" }}>
                Δεν είμαι πλέον σε κύηση
              </span>
            </label>
          ) : (
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_pregnant}
                onChange={handlePregnancyToggle}
                disabled={isSaving}
                className="w-4 h-4 rounded"
                style={{ accentColor: "#D4A5B9" }}
              />
              <span className="text-sm" style={{ color: "#5A6B8C" }}>
                Είμαι σε κύηση
              </span>
            </label>
          )}

          {formData.is_pregnant && (
            <div>
              <label
                htmlFor="last_period_date"
                className="block text-sm font-medium mb-2"
                style={{ color: "#5A6B8C" }}
              >
                Τελευταία περίοδος
              </label>
              <input
                type="date"
                id="last_period_date"
                name="last_period_date"
                value={formData.last_period_date}
                onChange={handleInputChange}
                max={new Date().toISOString().split("T")[0]}
                className="w-full px-4 py-2.5 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
                disabled={isSaving}
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-3" style={{ color: "#5A6B8C" }}>
            Ενδιαφέροντα
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {interestOptions.map((interest) => (
              <button
                key={interest}
                type="button"
                onClick={() => handleInterestToggle(interest)}
                disabled={isSaving}
                className={`p-3 rounded-xl font-medium transition-all duration-300 text-sm ${
                  formData.interests.includes(interest)
                    ? "shadow-lg scale-105"
                    : "opacity-60 hover:opacity-100"
                }`}
                style={{
                  background: formData.interests.includes(interest)
                    ? "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)"
                    : "rgba(216, 208, 240, 0.3)",
                  color: formData.interests.includes(interest) ? "white" : "#5A6B8C",
                }}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-3" style={{ color: "#5A6B8C" }}>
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
                  checked={formData.special_groups.includes(group)}
                  onChange={() => handleSpecialGroupToggle(group)}
                  disabled={isSaving}
                  className="w-4 h-4 rounded"
                  style={{ accentColor: "#D4A5B9" }}
                />
                <span className="ml-3 text-sm" style={{ color: "#5A6B8C" }}>
                  {group}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving}
            className="flex-1 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 disabled:opacity-50 cursor-pointer"
            style={{
              background: "rgba(216, 208, 240, 0.3)",
              color: "#5A6B8C",
            }}
          >
            Ακύρωση
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="flex-1 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
              color: "white",
            }}
          >
            {isSaving ? "Αποθήκευση..." : "Αποθήκευση"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProfileEdit;