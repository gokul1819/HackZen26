import { motion } from "framer-motion";

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-header">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            About{" "}
            <span
              style={{
                background: "var(--gradient-2)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              HackZen'26
            </span>
          </motion.h2>
          <p>The premier hackathon for aspiring innovators</p>
        </div>

        {/* About Text */}
        <motion.div
          className="about-text-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3>What is HackZen'26?</h3>
          <p>
            HackZen'26 is a Intra-College Level Hackathon organized by the Department
            of Artificial Intelligence and Data Science (AIDS) at Sri Krishna
            College of Engineering and Technology (SKCET).
          </p>
          <p>
            It's a platform for students from across the college to showcase their
            innovation, creativity, and technical skills by building solutions
            for real-world problems.
          </p>
          <p>
            Participants work in teams to build solutions across six exciting
            themes. Whether you're a coder, designer, or domain expert — there's
            a place for you.
          </p>
        </motion.div>

        {/* Chief Guest */}
        <div className="section-header" style={{ marginTop: "48px" }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Chief{" "}
            <span
              style={{
                background: "var(--gradient-2)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Guest
            </span>
          </motion.h2>
          <p>Inaugurating HackZen'26</p>
        </div>

        <motion.div
          className="chief-guest-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Left — Photo */}
          <div className="chief-guest-photo">
            <div className="photo-ring">
              <div className="photo-ring-inner">
                <img
                  src="/assets/chief-guest.jpg"
                  alt="Rhishinathvarma Marimuthu"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                <div className="photo-fallback" style={{ display: "none" }}>
                  RM
                </div>
              </div>
            </div>
          </div>

          {/* Right — Info */}
          <div className="chief-guest-info">
            <span className="cg-badge">Chief Guest</span>
            <h3>Rhishinathvarma Marimuthu</h3>
            <p className="cg-role">Lead & Technical CTO</p>
            <p className="cg-company">Scyverge</p>
            <p className="cg-bio">
              A seasoned technology leader with over a decade of experience in
              building scalable products and leading high-performance engineering
              teams. As the Lead & Technical CTO at Scyverge, he drives
              innovation across AI, cloud infrastructure, and full-stack
              development. Passionate about mentoring the next generation of
              engineers and empowering students to turn bold ideas into reality.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
