import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function ProblemCard({ icon, title, description, index }) {
  const navigate = useNavigate();

  return (
    <motion.div
      className="problem-card"
      variants={cardVariants}
      whileHover={{
        y: -8,
        scale: 1.03,
        rotate: 2,
        boxShadow: "0 12px 40px rgba(37, 99, 235, 0.12)",
        transition: { duration: 0.3 },
      }}
    >
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <button
        className="read-more-btn"
        onClick={() => navigate(`/problem/${index}`)}
      >
        Read More
      </button>
    </motion.div>
  );
}

export default ProblemCard;
