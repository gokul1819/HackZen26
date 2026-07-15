import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import themes from "../data/themes";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function Problems() {
  const navigate = useNavigate();

  return (
    <section className="section" id="problems">
      <div className="container">
        <div className="section-header">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Hackathon{" "}
            <span
              style={{
                background: "var(--gradient-2)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Themes
            </span>
          </motion.h2>
          <p>Choose from six exciting problem statements</p>
        </div>

        <motion.div
          className="themes-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {themes.map((theme, ti) => (
            <motion.div
              key={ti}
              className="theme-card"
              variants={cardVariants}
              whileHover={{
                y: -8,
                boxShadow: "0 20px 40px rgba(37, 99, 235, 0.08)",
                transition: { duration: 0.3 },
              }}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "220px",
              }}
            >
              <div>
                <div className="theme-card-header" style={{ borderBottom: "none", paddingBottom: 0, marginBottom: "12px" }}>
                  <span className="theme-icon" style={{ fontSize: "2.2rem" }}>{theme.icon}</span>
                  <h3 style={{ fontSize: "1.15rem", margin: 0 }}>{theme.title}</h3>
                </div>
                <p 
                  className="theme-description" 
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.9rem",
                    lineHeight: "1.6",
                    margin: "0 0 16px 0",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden"
                  }}
                >
                  {theme.description}
                </p>
              </div>

              <button
                className="read-more-btn"
                onClick={() => navigate(`/theme/${ti}`)}
                style={{ width: "100%", textAlign: "center" }}
              >
                Read More
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Problems;
