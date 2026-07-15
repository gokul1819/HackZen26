import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiPlus } from "react-icons/fi";

function Step2({ formData, setFormData, errors }) {
  const members = formData.members || [];

  const handleChange = (index, e) => {
    const updated = [...members];
    updated[index] = { ...updated[index], [e.target.name]: e.target.value };
    setFormData({ ...formData, members: updated });
  };

  const addMember = () => {
    if (members.length < 4) {
      setFormData({
        ...formData,
        members: [...members, { name: "", roll: "", gender: "" }],
      });
    }
  };

  const removeMember = (index) => {
    const updated = [...members];
    updated.splice(index, 1);
    setFormData({ ...formData, members: updated });
  };

  return (
    <div>
      <div className="step2-header">
        <div>
          <h3>Team Members</h3>
          <p className="step2-sub">Optional — up to 4 additional members (max 5 total)</p>
        </div>
        {members.length > 0 && (
          <span className="member-count">{members.length + 1}/5</span>
        )}
      </div>

      <AnimatePresence mode="popLayout">
        {members.map((member, i) => (
          <motion.div
            className="member-card-compact"
            key={`member-${i}`}
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: i === 0 ? 0 : 12 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="member-compact-header">
              <span className="member-badge">Member {i + 2}</span>
              <button
                className="member-remove-icon"
                onClick={() => removeMember(i)}
                title="Remove member"
              >
                <FiX size={14} />
              </button>
            </div>

            <div className="form-group compact-field">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={member.name || ""}
                onChange={(e) => handleChange(i, e)}
                placeholder={`Member ${i + 2} name`}
                className={errors?.[`member_${i}_name`] ? "input-error" : ""}
              />
              {errors?.[`member_${i}_name`] && (
                <span className="field-error">{errors[`member_${i}_name`]}</span>
              )}
            </div>

            <div className="form-row compact-row">
              <div className="form-group compact-field">
                <label>Roll Number</label>
                <input
                  type="text"
                  name="roll"
                  value={member.roll || ""}
                  onChange={(e) => handleChange(i, e)}
                  placeholder="e.g. 21CS002"
                  className={errors?.[`member_${i}_roll`] ? "input-error" : ""}
                />
                {errors?.[`member_${i}_roll`] && (
                  <span className="field-error">{errors[`member_${i}_roll`]}</span>
                )}
              </div>
              <div className="form-group compact-field">
                <label>Gender</label>
                <select
                  name="gender"
                  value={member.gender || ""}
                  onChange={(e) => handleChange(i, e)}
                  className={errors?.[`member_${i}_gender`] ? "input-error" : ""}
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {errors?.[`member_${i}_gender`] && (
                  <span className="field-error">{errors[`member_${i}_gender`]}</span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {members.length < 4 && (
        <motion.button
          className="add-member-compact"
          onClick={addMember}
          whileTap={{ scale: 0.97 }}
        >
          <FiPlus size={16} />
          Add Member {members.length + 2}
        </motion.button>
      )}
    </div>
  );
}

export default Step2;
