import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>
              <span style={{ background: "var(--gradient-2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>HackZen</span>'26
            </h3>
            <p>
              Official hackathon organized by the Department of Artificial
              Intelligence and Data Science (AI&DS), Sri Krishna College of
              Engineering and Technology.
            </p>
          </div>

          <div className="footer-links">
            <h4>Participate</h4>
            <ul>
              <li><Link to="/register">Register</Link></li>
              <li><a href="mailto:hackzen26@gmail.com">Contact Us</a></li>
              <li><a href="#">Brochure</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} HackZen'26 — Built with{" "}
            <span className="heart"><Heart size={14} fill="currentColor" /></span> by ZenXora
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
