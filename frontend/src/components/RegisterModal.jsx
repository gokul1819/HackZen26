import { useState } from "react";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import { Check } from "lucide-react";
import Step1 from "./Registration/Step1";
import Step2 from "./Registration/Step2";
import Step3 from "./Registration/Step3";
import FileUpload from "./Registration/FileUpload";
import { createRegistration, checkExisting } from "../services/api";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function RegisterModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ members: [] });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [teamId, setTeamId] = useState(null);

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.teamName?.trim()) newErrors.teamName = "Team name is required";
    if (!formData.leaderName?.trim()) newErrors.leaderName = "Leader name is required";
    if (!formData.leaderGender) newErrors.leaderGender = "Gender is required";

    if (!formData.leaderRoll?.trim()) {
      newErrors.leaderRoll = "Roll number is required";
    } else {
      const members = formData.members || [];
      const duplicate = members.some(
        (m) => m.roll && m.roll.trim().toLowerCase() === formData.leaderRoll.trim().toLowerCase()
      );
      if (duplicate) newErrors.leaderRoll = "Roll number already used by a team member";
    }

    if (!formData.leaderEmail?.trim()) {
      newErrors.leaderEmail = "Email is required";
    } else if (!EMAIL_REGEX.test(formData.leaderEmail)) {
      newErrors.leaderEmail = "Enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    const members = formData.members || [];

    for (let i = 0; i < members.length; i++) {
      const m = members[i];
      if (!m.name?.trim()) newErrors[`member_${i}_name`] = "Name is required";
      if (!m.roll?.trim()) newErrors[`member_${i}_roll`] = "Roll number is required";
      if (!m.gender) newErrors[`member_${i}_gender`] = "Gender is required";
    }

    const allRolls = [formData.leaderRoll, ...members.map((m) => m.roll)]
      .filter(Boolean)
      .map((r) => r.trim().toLowerCase());
    const rollSet = new Set(allRolls);
    if (rollSet.size < allRolls.length) newErrors.duplicateRolls = "Duplicate roll numbers not allowed";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const next = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setErrors({});
    setStep(step + 1);
  };

  const back = () => {
    setErrors({});
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const checkRes = await checkExisting({
        email: formData.leaderEmail,
        leaderRoll: formData.leaderRoll,
      });

      if (checkRes.exists) {
        toast.error(checkRes.message || "This team has already been registered.");
        setLoading(false);
        return;
      }

      const payload = {
        teamName: formData.teamName,
        leader: {
          name: formData.leaderName,
          roll: formData.leaderRoll,
          email: formData.leaderEmail,
          gender: formData.leaderGender,
        },
        members: (formData.members || []).filter((m) => m.name?.trim()),
      };

      const result = await createRegistration(payload);
      setTeamId(result.teamId);
      setRegistered(true);
      toast.success("Registration successful!");
    } catch (error) {
      toast.error(error.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setFormData({ members: [] });
    setErrors({});
    setRegistered(false);
    setTeamId(null);
    setLoading(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="modal-content"
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={handleClose}>
              <FiX size={20} />
            </button>

            {registered ? (
              <FileUpload teamId={teamId} email={formData.leaderEmail} onComplete={handleClose} />
            ) : (
              <>
                <div className="register-header">
                  <h2>Register for HackZen'26</h2>
                  <p>Fill out the form below to register your team</p>
                </div>

                <div className="steps-indicator">
                  {["Team Info", "Members", "Verify"].map((label, i) => (
                    <div className="step-item" key={i}>
                      <div
                        className={`step-circle ${
                          step > i + 1 ? "completed" : step === i + 1 ? "active" : ""
                        }`}
                      >
                        {step > i + 1 ? <Check size={14} strokeWidth={3} /> : i + 1}
                      </div>
                      <span className="step-label">{label}</span>
                      {i < 2 && (
                        <div className={`step-line ${step > i + 1 ? "completed" : ""}`} />
                      )}
                    </div>
                  ))}
                </div>

                <div className="form-card">
                  {step === 1 && <Step1 formData={formData} setFormData={setFormData} errors={errors} />}
                  {step === 2 && <Step2 formData={formData} setFormData={setFormData} errors={errors} />}
                  {step === 3 && <Step3 formData={formData} setFormData={setFormData} />}

                  {errors.duplicateRolls && (
                    <p style={{ color: "#ef4444", fontSize: "0.85rem", marginTop: "16px" }}>
                      {errors.duplicateRolls}
                    </p>
                  )}

                  <div className="form-actions">
                    {step > 1 ? (
                      <button className="btn btn-secondary" onClick={back}>
                        Back
                      </button>
                    ) : (
                      <button className="btn btn-secondary" onClick={handleClose}>
                        Go Back
                      </button>
                    )}
                    <div style={{ flex: 1 }} />
                    {step < 3 ? (
                      <button className="btn btn-primary" onClick={next}>
                        Next
                      </button>
                    ) : (
                      <button
                        className="btn btn-primary"
                        onClick={handleSubmit}
                        disabled={loading || !formData.infoCorrect || !formData.agreeRules}
                      >
                        {loading ? "Submitting..." : "Submit Registration"}
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default RegisterModal;
