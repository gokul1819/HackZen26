import { motion } from "framer-motion";
import ShinyText from "./ShinyText";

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
            <ShinyText text="A Note from the HODs" speed={3} />
          </motion.h2>
          <p>Department of AI&DS , SKCET</p>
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
              It is with immense joy that I welcome students from every
              department of SKCET to HackZen'26. This intra-college hackathon
              is a celebration of the diverse talent our institution holds,
              pushing your creativity and problem-solving to their fullest.
            </p>
            <p className="hod-message">
              When students from different disciplines come together to build,
              the results are truly extraordinary. Give it your best, support
              each other, and make this day one to remember.
            </p>
            <div className="hod-signature">
              <div className="hod-avatar">HOD</div>
              <div>
                <p className="hod-name">Dr.S.Venkata Lakshmi</p>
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
              I am thrilled to see HackZen'26 bring together bright minds from
              across all departments under one roof. This is a true test of
              your skills, creativity, and teamwork as students of SKCET, and
              I could not be more proud of each one of you.
            </p>
            <p className="hod-message">
              I wish every team the very best. Collaborate fearlessly, think
              boldly, and let today's effort inspire everything you build
              tomorrow.
            </p>
            <div className="hod-signature">
              <div className="hod-avatar">HOD</div>
              <div>
                <p className="hod-name">Dr.T.Sujatha</p>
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
