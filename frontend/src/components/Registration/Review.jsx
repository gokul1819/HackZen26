function Review({ formData }) {
  return (
    <div>
      <h3 style={{ marginBottom: "24px" }}>Review Your Registration</h3>

      <div className="review-section">
        <h4>Team Info</h4>
        <p>
          <strong>Team:</strong> {formData.teamName}
          <br />
          <strong>Institute:</strong> {formData.institute}
          <br />
          <strong>Department:</strong> {formData.department}
          <br />
          <strong>Theme:</strong> {formData.theme}
        </p>
      </div>

      <div className="review-section">
        <h4>Team Leader</h4>
        <p>
          <strong>Name:</strong> {formData.leaderName}
          <br />
          <strong>Email:</strong> {formData.leaderEmail}
          <br />
          <strong>Phone:</strong> {formData.leaderPhone}
        </p>
      </div>

      {(formData.members || []).length > 0 && (
        <div className="review-section">
          <h4>Members ({formData.members.length})</h4>
          {formData.members.map((m, i) => (
            <p key={i}>
              {m.name} — {m.email} — {m.phone}
            </p>
          ))}
        </div>
      )}

      <div className="review-section">
        <h4>Idea</h4>
        <p>{formData.ideaSummary}</p>
        {formData.driveLink && (
          <p>
            <strong>Drive Link:</strong>{" "}
            <a href={formData.driveLink} target="_blank" rel="noreferrer" style={{ color: "var(--accent)" }}>
              {formData.driveLink}
            </a>
          </p>
        )}
        {formData.fileName && (
          <p>
            <strong>File:</strong> {formData.fileName}
          </p>
        )}
      </div>
    </div>
  );
}

export default Review;
