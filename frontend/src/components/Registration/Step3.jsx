import toast from "react-hot-toast";
import { Check } from "lucide-react";

function Step3({ formData, setFormData }) {
  const infoCorrect = formData.infoCorrect || false;
  const agreeRules = formData.agreeRules || false;
  const pdfVisited = formData.pdfVisited || false;

  const toggle = (field) => {
    if (field === "agreeRules" && !pdfVisited) {
      toast.error("Please read the rules and guidelines PDF first by clicking the underlined link.");
      return;
    }
    setFormData({ ...formData, [field]: !formData[field] });
  };

  return (
    <div>
      <h3 style={{ marginBottom: "24px" }}>Verification</h3>

      <div className="verification-section">
        <label className="checkbox-label" onClick={() => toggle("infoCorrect")}>
          <span className={`custom-checkbox ${infoCorrect ? "checked" : ""}`}>
            {infoCorrect && <Check size={14} strokeWidth={3} />}
          </span>
          <span>I confirm that the information provided is correct</span>
        </label>

        <label 
          className={`checkbox-label ${!pdfVisited ? "disabled" : ""}`} 
          onClick={() => toggle("agreeRules")}
        >
          <span className={`custom-checkbox ${agreeRules ? "checked" : ""} ${!pdfVisited ? "disabled" : ""}`}>
            {agreeRules && <Check size={14} strokeWidth={3} />}
          </span>
          <span>
            I have read and agree to the{" "}
            <a
              href="/assets/rules.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rules-link"
              onClick={(e) => {
                e.stopPropagation();
                setFormData({ ...formData, pdfVisited: true });
              }}
            >
              rules and guidelines of HackZen'26
            </a>
          </span>
        </label>
      </div>
    </div>
  );
}

export default Step3;
