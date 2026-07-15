import { useState } from "react";
import { motion } from "framer-motion";
import RegisterModal from "./RegisterModal";

function Hero() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="hero">
      <div className="hero-bg" />
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-badge">
          <span className="dot" />
          Intra College Hackathon
        </div>

        <h1>
          Hack<span>Zen</span>'26
        </h1>

        <p className="hero-subtitle">
          Department of Artificial Intelligence & Data Science
        </p>
        <p className="hero-college">
          Sri Krishna College of Engineering and Technology
        </p>

        <p className="hero-desc">
          Organized by <strong>Dr. Venkatalakshmi</strong> &{" "}
          <strong>Dr. Sujatha</strong>
        </p>

        <div className="hero-buttons">
          <button
            className="btn btn-primary btn-large"
            onClick={() => setModalOpen(true)}
          >
            Register Now
          </button>
          <a href="#problems" className="btn btn-secondary btn-large">
            Explore Themes
          </a>
        </div>

        <div className="hero-floating">
          <div className="float-orb float-orb-1" />
          <div className="float-orb float-orb-2" />
          <div className="float-orb float-orb-3" />
          <svg className="hero-neural" viewBox="0 0 400 300" fill="none">
            <circle cx="80" cy="60" r="3" fill="#2563EB" opacity="0.4" />
            <circle cx="200" cy="40" r="2.5" fill="#2563EB" opacity="0.3" />
            <circle cx="320" cy="80" r="3" fill="#2563EB" opacity="0.35" />
            <circle cx="150" cy="150" r="2" fill="#06B6D4" opacity="0.3" />
            <circle cx="280" cy="180" r="2.5" fill="#2563EB" opacity="0.25" />
            <circle cx="60" cy="200" r="2" fill="#06B6D4" opacity="0.3" />
            <circle cx="350" cy="240" r="3" fill="#2563EB" opacity="0.35" />
            <circle cx="120" cy="260" r="2" fill="#2563EB" opacity="0.2" />
            <line x1="80" y1="60" x2="200" y2="40" stroke="#2563EB" stroke-width="0.5" opacity="0.15" />
            <line x1="200" y1="40" x2="320" y2="80" stroke="#2563EB" stroke-width="0.5" opacity="0.12" />
            <line x1="150" y1="150" x2="280" y2="180" stroke="#06B6D4" stroke-width="0.5" opacity="0.1" />
            <line x1="80" y1="60" x2="150" y2="150" stroke="#2563EB" stroke-width="0.5" opacity="0.1" />
            <line x1="320" y1="80" x2="280" y2="180" stroke="#2563EB" stroke-width="0.5" opacity="0.1" />
            <line x1="60" y1="200" x2="120" y2="260" stroke="#06B6D4" stroke-width="0.5" opacity="0.1" />
            <line x1="280" y1="180" x2="350" y2="240" stroke="#2563EB" stroke-width="0.5" opacity="0.12" />
            <line x1="120" y1="260" x2="350" y2="240" stroke="#2563EB" stroke-width="0.5" opacity="0.08" />
          </svg>
        </div>
      </motion.div>

      <RegisterModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}

export default Hero;
