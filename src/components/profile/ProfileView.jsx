function ProfileView({ profileData, onEdit }) {
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("el-GR");
  };

  const displayValue = (value) => {
    if (Array.isArray(value)) {
      return value.length > 0 ? value.join(", ") : "-";
    }
    return value || "-";
  };

  return (
    <div
      className="rounded-3xl shadow-xl p-6 sm:p-8"
      style={{
        background: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3
          className="text-xl font-semibold"
          style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
        >
          Προφίλ
        </h3>
        <button
          onClick={onEdit}
          className="px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
          style={{
            background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
            color: "white",
          }}
        >
          Επεξεργασία
        </button>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "#5A6B8C" }}>
              Όνομα
            </label>
            <p className="text-base" style={{ color: "#4A5568" }}>
              {displayValue(profileData?.name)}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "#5A6B8C" }}>
              Email
            </label>
            <p className="text-base" style={{ color: "#4A5568" }}>
              {displayValue(profileData?.email)}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "#5A6B8C" }}>
              Ηλικία
            </label>
            <p className="text-base" style={{ color: "#4A5568" }}>
              {profileData?.mother_birth_date
                ? `${Math.floor((new Date() - new Date(profileData.mother_birth_date)) / (365.25 * 24 * 60 * 60 * 1000))} ετών`
                : "-"}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "#5A6B8C" }}>
              Επάγγελμα
            </label>
            <p className="text-base" style={{ color: "#4A5568" }}>
              {displayValue(profileData?.profession)}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "#5A6B8C" }}>
              Πόλη
            </label>
            <p className="text-base" style={{ color: "#4A5568" }}>
              {displayValue(profileData?.city)}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "#5A6B8C" }}>
              Περιοχή
            </label>
            <p className="text-base" style={{ color: "#4A5568" }}>
              {displayValue(profileData?.area)}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "#5A6B8C" }}>
              Κατάσταση κύησης
            </label>
            <span
              className="inline-block px-3 py-1 rounded-full text-sm font-medium"
              style={
                profileData?.is_pregnant
                  ? {
                      background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                      color: "white",
                    }
                  : {
                      background: "rgba(216, 208, 240, 0.3)",
                      color: "#7B8AAA",
                    }
              }
            >
              {profileData?.is_pregnant ? "Σε κύηση" : "Όχι σε κύηση"}
            </span>
          </div>

          {profileData?.is_pregnant && (
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: "#5A6B8C" }}>
                Τελευταία περίοδος
              </label>
              <p className="text-base" style={{ color: "#4A5568" }}>
                {formatDate(profileData?.last_period_date)}
              </p>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
            Ενδιαφέροντα
          </label>
          <div className="flex flex-wrap gap-2">
            {profileData?.interests && profileData.interests.length > 0 ? (
              profileData.interests.map((interest, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full text-sm"
                  style={{
                    background: "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)",
                    color: "white",
                  }}
                >
                  {interest}
                </span>
              ))
            ) : (
              <p className="text-base" style={{ color: "#7B8AAA" }}>
                Δεν έχουν επιλεγεί ενδιαφέροντα
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
            Ειδικές Ομάδες
          </label>
          <div className="flex flex-wrap gap-2">
            {profileData?.special_groups && profileData.special_groups.length > 0 ? (
              profileData.special_groups.map((group, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full text-sm"
                  style={{
                    background: "rgba(216, 208, 240, 0.5)",
                    color: "#5A6B8C",
                  }}
                >
                  {group}
                </span>
              ))
            ) : (
              <p className="text-base" style={{ color: "#7B8AAA" }}>
                Δεν έχουν επιλεγεί ειδικές ομάδες
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileView;