import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import themes from "../data/themes";

function ThemeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const ti = Number(id);
  const theme = themes[ti];

  function goToThemes() {
    navigate("/");
    setTimeout(() => {
      document.getElementById("problems")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  if (!theme) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: "center", padding: "120px 20px" }}>
          <h2>Theme Not Found</h2>
          <button className="btn btn-primary" onClick={() => navigate("/")} style={{ marginTop: "20px" }}>
            Go Back
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px", margin: "0 auto", padding: "100px 20px 60px" }}>
        <motion.button
          className="problem-back-btn"
          onClick={goToThemes}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          ← Back to Themes
        </motion.button>

        {/* Theme Header Card */}
        <motion.div
          className="problem-detail-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: "32px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "16px" }}>
            <span style={{ fontSize: "2.5rem" }}>{theme.icon}</span>
            <h1 className="problem-detail-title" style={{ margin: 0, fontSize: "1.8rem" }}>{theme.title}</h1>
          </div>
          <div className="problem-detail-divider" />
          <p className="problem-detail-desc" style={{ marginBottom: 0 }}>
            {theme.description}
          </p>
        </motion.div>

        <h2 style={{ fontSize: "1.4rem", fontWeight: "700", marginBottom: "20px", color: "#1F2937" }}>
          Available Problem Statements ({theme.problems.length})
        </h2>

        {/* Problem Statements List */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "28px" }}>
          {theme.problems.map((prob, pi) => (
            <motion.div
              key={pi}
              className="problem-detail-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * (pi + 1) }}
            >
              <div className="problem-detail-header" style={{ marginBottom: "20px" }}>
                <span className="problem-detail-badge">
                  Problem {prob.id}
                </span>
                <span className="problem-detail-theme-badge">
                  {theme.icon} {theme.title}
                </span>
              </div>

              <div className="problem-detail-section">
                <h3>Problem Statement</h3>
                <p>{prob.statement}</p>
              </div>

              <div className="problem-detail-section" style={{ marginBottom: "28px" }}>
                <h3>Objective</h3>
                <p>{prob.objective}</p>
              </div>

              <div className="problem-detail-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => navigate("/register")}
                >
                  Register Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ThemeDetail;
