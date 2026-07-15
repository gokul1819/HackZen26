import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

function HodNote() {
  return (
    <section className="section hod-note-section" id="hod-note">
      <div className="container">
        <div className="section-header">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            A Note from{" "}
            <span
              style={{
                background: "var(--gradient-2)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              the HODs
            </span>
          </motion.h2>
          <p>Department of AIDS , SKCET</p>
        </div>

        <motion.div
          className="hod-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.div
            className="hod-card"
            variants={cardVariants}
            whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(45,138,94,0.12)" }}
          >
            <div className="hod-quote-icon">"</div>
            <p className="hod-message">
              It is with great pride and enthusiasm that I invite you to
              HackZen'26. This hackathon is a platform for students to showcase
              their innovation, creativity, and technical skills by building
              solutions for real-world problems.
            </p>
            <p className="hod-message">
              I encourage every participant to push boundaries, collaborate
              fearlessly, and turn bold ideas into impactful solutions.
            </p>
            <div className="hod-signature">
              <div className="hod-avatar">HOD</div>
              <div>
                <p className="hod-name">Dr.Venkatalakshmi</p>
                <p className="hod-title">Head of Department</p>
                <p className="hod-dept">
                  Department of Artificial Intelligence & Data Science
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hod-card"
            variants={cardVariants}
            whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(45,138,94,0.12)" }}
          >
            <div className="hod-quote-icon">"</div>
            <p className="hod-message">
              I am delighted that our department is organizing HackZen'26.
              Events like these help students go beyond classroom learning and
              apply their knowledge to tackle real challenges.
            </p>
            <p className="hod-message">
              I wish all participants the very best and look forward to
              witnessing groundbreaking innovations that will shape our future.
            </p>
            <div className="hod-signature">
              <div className="hod-avatar">HOD</div>
              <div>
                <p className="hod-name">Dr. Sujatha</p>
                <p className="hod-title">Head of Department</p>
                <p className="hod-dept">
                  Department of Artificial Intelligence & Data Science
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default HodNote;
