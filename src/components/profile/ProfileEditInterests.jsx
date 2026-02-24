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

function ProfileEditInterests({ interests, isSaving, onToggle }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-3" style={{ color: "#5A6B8C" }}>
        Ενδιαφέροντα
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {interestOptions.map((interest) => (
          <button
            key={interest}
            type="button"
            onClick={() => onToggle(interest)}
            disabled={isSaving}
            className={`p-3 rounded-xl font-medium transition-all duration-300 text-sm ${
              interests.includes(interest) ? "shadow-lg scale-105" : "opacity-60 hover:opacity-100"
            }`}
            style={{
              background: interests.includes(interest)
                ? "linear-gradient(135deg, #E8B4C8 0%, #B8C9E8 100%)"
                : "rgba(216, 208, 240, 0.3)",
              color: interests.includes(interest) ? "white" : "#5A6B8C",
            }}
          >
            {interest}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ProfileEditInterests;