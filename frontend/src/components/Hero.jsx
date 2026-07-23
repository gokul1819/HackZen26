import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Countdown from "./Countdown";

function Hero() {

  return (
    <section className="hero">
      <div className="hero-bg" />
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-split">
          {/* LEFT — title + CTAs */}
          <div className="hero-left">
            <div className="hero-badge">
              <span className="dot" />
              AI & DS · v1
            </div>

            <div className="hero-kicker">THE CAMPUS BUILD LAB</div>
            <h1>Hack<span>Zen</span>'<sup>26</sup></h1>

            <p className="hero-college">
              Sri Krishna College of Engineering and Technology
            </p>
            <p className="hero-subtitle">
              Department of Artificial Intelligence & Data Science
            </p>

            <p className="hero-desc">Turn your caffeine-fueled ideas into reality.</p>

            <div className="hero-buttons">
              <Link to="/register" className="btn btn-primary btn-large">
                Register Now
              </Link>
              <a href="#problems" className="btn btn-secondary btn-large">
                Explore Themes
              </a>
            </div>
          </div>

          {/* RIGHT — countdown */}
          <div className="hero-right">
            <div className="hero-countdown-label">Event starts in</div>
            <Countdown />
          </div>
        </div>

        {/* BOTTOM — stat cards */}
        <div className="hero-console" aria-label="Hackathon highlights">
          <div onClick={() => window.location.hash = 'problems'} style={{ cursor: 'pointer' }}>
            <div className="hero-stat-icon">⬡</div>
            <span>6</span>
            <b>Themes</b>
            <small>one bold starting point</small>
          </div>
          <div>
            <div className="hero-stat-icon">↯</div>
            <span>Break</span>
            <b>The Loop</b>
            <small>same problems, new minds</small>
          </div>
          <div>
            <div className="hero-stat-icon">◎</div>
            <span>Aug 13</span>
            <b>Event Day</b>
            <small>Venue: C4 - Lab</small>
          </div>
        </div>

        <div className="hero-floating">
          <div className="float-orb float-orb-1" />
          <div className="float-orb float-orb-2" />
          <div className="float-orb float-orb-3" />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
