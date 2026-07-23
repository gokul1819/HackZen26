import { motion } from "framer-motion";
import ShinyText from "./ShinyText";
import { FiPhone, FiMail } from "react-icons/fi";

const staffCoordinators = [
  { name: "Mr S Senthil Kumar", role: "Faculty Coordinator", phone: "9688213669", dept: "Department of AI&DS, SKCET" },
  { name: "Mr P Ramprakash", role: "Faculty Coordinator", phone: "9940999341", dept: "Department of AI&DS, SKCET" },
];

const studentCoordinators = [
  { 
    name: "Gokul G", 
    role: "Student Coordinator", 
    phone: "9363922470", 
    email: "727724euai045@skcet.ac.in", 
    dept: "Department of AI&DS, SKCET",
    image: "/assets/gokul.jpg",
    imagePosition: "center 55%",
    imageScale: 1.4
  },
  { 
    name: "Harish H", 
    role: "Student Coordinator", 
    phone: "9342683300", 
    email: "727724euai055@skcet.ac.in", 
    dept: "Department of AI&DS, SKCET",
    image: "/assets/harish.jpg",
    imagePosition: "center 8%"
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function Coordinators() {
  return (
    <section className="section" id="coordinators">
      <div className="container">
        <div className="section-header">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <ShinyText text="Meet the Team" speed={3} />
          </motion.h2>
          <p>The people making HackZen'26 happen</p>
        </div>

        <div className="team-group">
          <motion.h3
            className="team-group-title"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Staff Coordinators
          </motion.h3>
          <motion.div
            className="coordinators-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {staffCoordinators.map((c, i) => (
              <motion.div
                className="coordinator-card"
                key={i}
                variants={cardVariants}
                whileHover={{ y: -8, boxShadow: "0 12px 40px rgba(45,138,94,0.15)" }}
              >
                <div className="coordinator-avatar staff" style={{ overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {c.image ? (
                    <img 
                      src={c.image} 
                      alt={c.name} 
                      style={{ 
                        width: "100%", 
                        height: "100%", 
                        objectFit: "cover", 
                        objectPosition: c.imagePosition || "center",
                        transform: c.imageScale ? `scale(${c.imageScale})` : "none"
                      }} 
                    />
                  ) : (
                    c.name.charAt(0)
                  )}
                </div>
                <h3>{c.name}</h3>
                <div className="role">{c.role}</div>
                <div className="dept">{c.dept}</div>
                <div className="coordinator-contacts">
                  {c.phone && (
                    <div className="coordinator-contact">
                      <a href={`tel:${c.phone}`} className="contact-link phone">
                        <FiPhone size={14} /> {c.phone}
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="team-group">
          <motion.h3
            className="team-group-title"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Student Coordinators
          </motion.h3>
          <motion.div
            className="coordinators-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {studentCoordinators.map((c, i) => (
              <motion.div
                className="coordinator-card"
                key={i}
                variants={cardVariants}
                whileHover={{ y: -8, boxShadow: "0 12px 40px rgba(45,138,94,0.15)" }}
              >
                <div className="coordinator-avatar student" style={{ overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {c.image ? (
                    <img 
                      src={c.image} 
                      alt={c.name} 
                      style={{ 
                        width: "100%", 
                        height: "100%", 
                        objectFit: "cover", 
                        objectPosition: c.imagePosition || "center",
                        transform: c.imageScale ? `scale(${c.imageScale})` : "none"
                      }} 
                    />
                  ) : (
                    c.name.charAt(0)
                  )}
                </div>
                <h3>{c.name}</h3>
                <div className="role">{c.role}</div>
                <div className="dept">{c.dept}</div>
                <div className="coordinator-contacts">
                  {c.phone && (
                    <div className="coordinator-contact">
                      <a href={`tel:${c.phone}`} className="contact-link phone">
                        <FiPhone size={14} /> {c.phone}
                      </a>
                    </div>
                  )}
                  {c.email && (
                    <div className="coordinator-contact">
                      <a href={`mailto:${c.email}`} className="contact-link email">
                        <FiMail size={14} /> {c.email}
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Coordinators;
