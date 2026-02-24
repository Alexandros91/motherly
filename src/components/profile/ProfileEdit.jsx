import { useState } from "react";
import ProfileEditFields from "./ProfileEditFields";
import ProfileEditPregnancy from "./ProfileEditPregnancy";
import ProfileEditInterests from "./ProfileEditInterests";
import ProfileEditSpecialGroups from "./ProfileEditSpecialGroups";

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
        <ProfileEditFields
          formData={formData}
          isSaving={isSaving}
          onInputChange={handleInputChange}
        />
        <ProfileEditPregnancy
          formData={formData}
          isCurrentlyPregnant={profileData?.is_pregnant}
          isSaving={isSaving}
          onInputChange={handleInputChange}
          onPregnancyToggle={handlePregnancyToggle}
          onFormDataChange={setFormData}
        />
        <ProfileEditInterests
          interests={formData.interests}
          isSaving={isSaving}
          onToggle={handleInterestToggle}
        />
        <ProfileEditSpecialGroups
          specialGroups={formData.special_groups}
          isSaving={isSaving}
          onToggle={handleSpecialGroupToggle}
        />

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