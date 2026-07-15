function Step1({ formData, setFormData, errors }) {
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h3 style={{ marginBottom: "24px" }}>Team Information</h3>

      <div className="form-group">
        <label>Team Name *</label>
        <input
          type="text"
          name="teamName"
          value={formData.teamName || ""}
          onChange={handleChange}
          placeholder="Enter your team name"
          className={errors?.teamName ? "input-error" : ""}
          required
        />
        {errors?.teamName && <span className="field-error">{errors.teamName}</span>}
      </div>

      <div className="form-group">
        <label>Leader Name *</label>
        <input
          type="text"
          name="leaderName"
          value={formData.leaderName || ""}
          onChange={handleChange}
          placeholder="Leader's full name"
          className={errors?.leaderName ? "input-error" : ""}
          required
        />
        {errors?.leaderName && <span className="field-error">{errors.leaderName}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Leader Roll Number *</label>
          <input
            type="text"
            name="leaderRoll"
            value={formData.leaderRoll || ""}
            onChange={handleChange}
            placeholder="e.g. 21CS001"
            className={errors?.leaderRoll ? "input-error" : ""}
            required
          />
          {errors?.leaderRoll && <span className="field-error">{errors.leaderRoll}</span>}
        </div>
        <div className="form-group">
          <label>Leader Email *</label>
          <input
            type="email"
            name="leaderEmail"
            value={formData.leaderEmail || ""}
            onChange={handleChange}
            placeholder="leader@email.com"
            className={errors?.leaderEmail ? "input-error" : ""}
            required
          />
          {errors?.leaderEmail && <span className="field-error">{errors.leaderEmail}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Leader Gender *</label>
        <select
          name="leaderGender"
          value={formData.leaderGender || ""}
          onChange={handleChange}
          className={errors?.leaderGender ? "input-error" : ""}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        {errors?.leaderGender && <span className="field-error">{errors.leaderGender}</span>}
      </div>
    </div>
  );
}

export default Step1;
