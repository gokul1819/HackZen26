function Step3({ formData, setFormData }) {
  const infoCorrect = formData.infoCorrect || false;
  const agreeRules = formData.agreeRules || false;

  const toggle = (field) => {
    setFormData({ ...formData, [field]: !formData[field] });
  };

  return (
    <div>
      <h3 style={{ marginBottom: "24px" }}>Verification</h3>

      <div className="verification-section">
        <label className="checkbox-label" onClick={() => toggle("infoCorrect")}>
          <span className={`custom-checkbox ${infoCorrect ? "checked" : ""}`}>
            {infoCorrect && "✓"}
          </span>
          <span>I confirm that the information provided is correct</span>
        </label>

        <label className="checkbox-label" onClick={() => toggle("agreeRules")}>
          <span className={`custom-checkbox ${agreeRules ? "checked" : ""}`}>
            {agreeRules && "✓"}
          </span>
          <span>I have read and agree to the rules and guidelines of HackZen'26</span>
        </label>
      </div>
    </div>
  );
}

export default Step3;
