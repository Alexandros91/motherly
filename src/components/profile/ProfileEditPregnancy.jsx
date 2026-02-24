function ProfileEditPregnancy({ formData, isCurrentlyPregnant, isSaving, onInputChange, onPregnancyToggle, onFormDataChange }) {
  return (
    <div
      className="rounded-2xl p-4 space-y-4"
      style={{ background: "rgba(211,223,242,0.2)", border: "1px solid rgba(184,201,232,0.4)" }}
    >
      {isCurrentlyPregnant ? (
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={!formData.is_pregnant}
            onChange={(e) =>
              onFormDataChange((prev) => ({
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
            onChange={onPregnancyToggle}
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
          <label htmlFor="last_period_date" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
            Τελευταία περίοδος
          </label>
          <input
            type="date"
            id="last_period_date"
            name="last_period_date"
            value={formData.last_period_date}
            onChange={onInputChange}
            max={new Date().toISOString().split("T")[0]}
            className="w-full px-4 py-2.5 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
            disabled={isSaving}
          />
        </div>
      )}
    </div>
  );
}

export default ProfileEditPregnancy;