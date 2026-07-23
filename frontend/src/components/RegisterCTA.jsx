import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function RegisterCTA() {
  return (
    <section className="section register-cta">
      <div className="container">
        <motion.div
          className="cta-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>Ready to Build the Future?</h2>
          <p>
            Assemble your team, pick a theme, and bring your boldest idea to
            life. Registration is free and open to all college students.
          </p>
          <div className="cta-buttons">
            <Link to="/register" className="btn btn-primary btn-large">
              Register Now <ArrowRight size={16} style={{ verticalAlign: "-2px", marginLeft: 4 }} />
            </Link>
            <a href="#timeline" className="btn btn-secondary btn-large">
              View Timeline
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default RegisterCTA;
