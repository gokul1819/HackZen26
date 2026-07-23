import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import themes from "../data/themes";

function ProblemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ti, pi] = id.split("-").map(Number);
  const theme = themes[ti];
  const problem = theme?.problems[pi];

  function goToThemes() {
    navigate("/");
    setTimeout(() => {
      document.getElementById("problems")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  if (!theme || !problem) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: "center", padding: "100px 20px" }}>
          <h2>Problem Statement Not Found</h2>
          <button className="btn btn-primary" onClick={() => navigate("/")}>
            Go Back
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "780px", margin: "0 auto", padding: "100px 20px 60px" }}>
        <motion.button
          className="problem-back-btn"
          onClick={goToThemes}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <ArrowLeft size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
          Back to Themes
        </motion.button>

        <motion.div
          className="problem-detail-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="problem-detail-header">
            <div>
              <span className="problem-detail-badge">
                Problem {problem.id}
              </span>
              <span className="problem-detail-theme-badge">
                <theme.icon size={14} style={{ verticalAlign: "-2px", marginRight: 4 }} /> {theme.title}
              </span>
            </div>
          </div>

          <h1 className="problem-detail-title">{theme.title}</h1>

          <div className="problem-detail-divider" />

          <div className="problem-detail-section">
            <h3>Problem Statement</h3>
            <p>{problem.statement}</p>
          </div>

          <div className="problem-detail-section">
            <h3>Objective</h3>
            <p>{problem.objective}</p>
          </div>

          <div className="problem-detail-actions">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/register")}
            >
              Register Now
            </button>
            <button
              className="btn btn-secondary"
              onClick={goToThemes}
            >
              View All Themes
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ProblemDetail;
