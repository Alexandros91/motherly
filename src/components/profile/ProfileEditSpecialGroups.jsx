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

function ProfileEditSpecialGroups({ specialGroups, isSaving, onToggle }) {
  return (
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
              checked={specialGroups.includes(group)}
              onChange={() => onToggle(group)}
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
  );
}

export default ProfileEditSpecialGroups;