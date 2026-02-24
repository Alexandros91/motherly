function ProfileEditFields({ formData, isSaving, onInputChange }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div>
        <label htmlFor="first_name" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
          Όνομα
        </label>
        <input
          type="text"
          id="first_name"
          name="first_name"
          value={formData.first_name}
          onChange={onInputChange}
          className="w-full px-4 py-2.5 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
          disabled={isSaving}
        />
      </div>

      <div>
        <label htmlFor="mother_birth_date" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
          Ημερομηνία Γέννησής σου
        </label>
        <input
          type="date"
          id="mother_birth_date"
          name="mother_birth_date"
          value={formData.mother_birth_date}
          onChange={onInputChange}
          max={new Date().toISOString().split("T")[0]}
          className="w-full px-4 py-2.5 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
          disabled={isSaving}
        />
      </div>

      <div>
        <label htmlFor="profession" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
          Επάγγελμα
        </label>
        <input
          type="text"
          id="profession"
          name="profession"
          value={formData.profession}
          onChange={onInputChange}
          className="w-full px-4 py-2.5 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
          disabled={isSaving}
        />
      </div>

      <div>
        <label htmlFor="city" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
          Πόλη
        </label>
        <input
          type="text"
          id="city"
          name="city"
          value={formData.city}
          onChange={onInputChange}
          className="w-full px-4 py-2.5 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
          disabled={isSaving}
        />
      </div>

      <div>
        <label htmlFor="area" className="block text-sm font-medium mb-2" style={{ color: "#5A6B8C" }}>
          Περιοχή
        </label>
        <input
          type="text"
          id="area"
          name="area"
          value={formData.area}
          onChange={onInputChange}
          className="w-full px-4 py-2.5 rounded-2xl bg-white/70 border-0 outline-none text-gray-600 focus:bg-white focus:ring-2 transition-all"
          disabled={isSaving}
        />
      </div>
    </div>
  );
}

export default ProfileEditFields;