import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import ShinyText from "./ShinyText";
import themes from "../data/themes";

function MobileThemes() {
  const navigate = useNavigate();

  return (
    <div className="themes-mobile-grid">
      {themes.map((theme, ti) => (
        <motion.div
          key={ti}
          className="theme-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: ti * 0.08 }}
          whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(37,99,235,0.08)" }}
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: "220px",
            position: "relative",
          }}
        >
          <span className="theme-num">{String(ti + 1).padStart(2, "0")}</span>
          <div>
            <div className="theme-card-header" style={{ borderBottom: "none", paddingBottom: 0, marginBottom: "12px" }}>
              <span className="theme-icon" style={{ display: "inline-flex" }}><theme.icon size={36} strokeWidth={1.5} /></span>
              <h3 style={{ fontSize: "1.15rem", margin: 0 }}>{theme.title}</h3>
            </div>
            <p style={{
              color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.6",
              margin: "0 0 16px 0", display: "-webkit-box",
              WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden",
            }}>
              {theme.description}
            </p>
          </div>
          <div className="theme-card-footer">
            <span className="theme-problem-count">{theme.problems.length} Problems</span>
            <button className="read-more-btn" onClick={() => navigate(`/theme/${ti}`)}>Read More</button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function Problems() {
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const theme = themes[active];

  return (
    <section className="section" id="problems">
      {/* Desktop split-panel */}
      <div className="split-panel">
        <div className="split-panel-sidebar">
          <div className="split-panel-sidebar-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <ShinyText text="Hackathon Themes" speed={3} />
            </motion.h2>
            <p>Choose from six exciting problem statements</p>
          </div>

          <div className="split-panel-list">
            {themes.map((t, i) => (
              <motion.button
                key={i}
                className={`split-panel-item ${i === active ? "active" : ""}`}
                onClick={() => setActive(i)}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.15 }}
              >
                <span className="split-panel-item-icon"><t.icon size={20} strokeWidth={1.8} /></span>
                <span className="split-panel-item-text">
                  <span className="split-panel-item-title">{t.title}</span>
                  <span className="split-panel-item-count">{t.problems.length} Problems</span>
                </span>
                <ChevronRight size={16} className="split-panel-item-arrow" />
              </motion.button>
            ))}
          </div>
        </div>

        <div className="split-panel-content">
          <div className="theme-radar" aria-hidden="true"><i /><i /><i /></div>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="split-panel-detail"
              initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="split-panel-detail-header">
                <span className="split-panel-detail-icon"><theme.icon size={40} strokeWidth={1.5} /></span>
                <div>
                  <span className="split-panel-detail-index">Theme {String(active + 1).padStart(2, "0")}</span>
                  <h3 className="split-panel-detail-title">{theme.title}</h3>
                </div>
              </div>

              <p className="split-panel-detail-desc">{theme.description}</p>

              <div className="split-panel-detail-problems">
                {theme.problems.map((prob, pi) => (
                  <motion.div
                    key={pi}
                    className="split-panel-problem-card"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: pi * 0.1 + 0.15 }}
                  >
                    <span className="split-panel-problem-num">Problem {pi + 1}</span>
                    <p className="split-panel-problem-text">{prob.statement}</p>
                    <button
                      className="read-more-btn"
                      onClick={() => navigate(`/theme/${active}`)}
                    >
                      View Details
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile fallback */}
      <div className="scroll-story-mobile">
        <div className="container">
          <div className="section-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <ShinyText text="Hackathon Themes" speed={3} />
            </motion.h2>
            <p>Choose from six exciting problem statements</p>
          </div>
          <MobileThemes />
        </div>
      </div>
    </section>
  );
}

export default Problems;
