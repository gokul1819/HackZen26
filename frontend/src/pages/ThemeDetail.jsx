import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Compass, Layers3, Target } from "lucide-react";
import themes from "../data/themes";

function ThemeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const themeIndex = Number(id);
  const theme = themes[themeIndex];

  function goToThemes() {
    navigate("/");
    setTimeout(() => document.getElementById("problems")?.scrollIntoView({ behavior: "smooth" }), 100);
  }

  if (!theme) {
    return (
      <section className="section theme-detail-page">
        <div className="theme-detail-shell theme-not-found">
          <h1>Theme not found</h1>
          <button className="btn btn-primary" onClick={goToThemes}>Return to themes</button>
        </div>
      </section>
    );
  }

  const ThemeIcon = theme.icon;

  return (
    <main className="theme-detail-page">
      <div className="theme-detail-shell">
        <motion.button
          className="theme-detail-back"
          onClick={goToThemes}
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
        >
          <ArrowLeft size={16} /> All themes
        </motion.button>

        <motion.header
          className="theme-hero-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="theme-hero-glow" aria-hidden="true" />
          <div className="theme-hero-main">
            <div className="theme-icon-orbit"><ThemeIcon size={34} strokeWidth={1.8} /></div>
            <div>
              <p className="theme-eyebrow"><Compass size={14} /> Challenge theme {String(themeIndex + 1).padStart(2, "0")}</p>
              <h1>{theme.title}</h1>
            </div>
          </div>
          <p className="theme-hero-description">{theme.description}</p>
          <div className="theme-hero-meta">
            <span><Layers3 size={15} /> {theme.problems.length} problem statements</span>
            <span><CheckCircle2 size={15} /> Open for submissions</span>
          </div>
        </motion.header>

        <section className="theme-problems-section" aria-labelledby="problem-statements">
          <div className="theme-problems-heading">
            <div>
              <p className="theme-eyebrow">Choose a direction</p>
              <h2 id="problem-statements">Problem statements</h2>
            </div>
            <p>Pick one challenge to shape your solution around.</p>
          </div>

          <div className="theme-problem-grid">
            {theme.problems.map((problem, problemIndex) => (
              <motion.article
                className="theme-problem-card"
                key={problemIndex}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.1 + problemIndex * 0.1 }}
              >
                <div className="theme-problem-topline">
                  <span className="theme-problem-number">{String(problemIndex + 1).padStart(2, "0")}</span>
                  <span className="theme-problem-label">Problem statement</span>
                </div>

                <p className="theme-problem-statement">{problem.statement}</p>

                <div className="theme-objective">
                  <div className="theme-objective-label"><Target size={15} /> The objective</div>
                  <p>{problem.objective}</p>
                </div>

                <div className="theme-problem-footer">
                  <button className="theme-register-btn" onClick={() => navigate("/register")}>
                    Register for this challenge <ArrowUpRight size={17} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default ThemeDetail;
