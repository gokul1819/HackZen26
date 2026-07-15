import { motion } from "framer-motion";

const steps = [
  {
    icon: "📝",
    title: "Registration",
    description: "Form a team of 2-5 members and register online.",
    date: "Now Open",
  },
  {
    icon: "⏰",
    title: "Deadline",
    description: "Last date to submit your team registration.",
    date: "29 July",
  },
  {
    icon: "🔍",
    title: "Online Evaluation",
    description: "Expert panel shortlists the top 35 teams.",
    date: "Top 35 Teams",
  },
  {
    icon: "🚀",
    title: "Final Product Submission",
    description: "Submit your working prototype and documentation.",
    date: "13 August",
  },
  {
    icon: "🎤",
    title: "Final Presentation",
    description: "Present your prototype to the judges.",
    date: "Presentation Day",
  },
  {
    icon: "🏆",
    title: "Winner Announcement",
    description: "Winners revealed and prizes awarded!",
    date: "Finale",
  },
];

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const iconPop = {
  hidden: { scale: 0, rotate: -180 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 260, damping: 20, delay: 0.2 },
  },
};

function Workflow() {
  return (
    <section className="section" id="workflow">
      <div className="container">
        <div className="section-header">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Event{" "}
            <span
              style={{
                background: "var(--gradient-2)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Timeline
            </span>
          </motion.h2>
          <p>From registration to victory — here's the journey</p>
        </div>

        <div className="v-timeline">
          <div className="v-timeline-line" />

          {steps.map((step, i) => (
            <motion.div
              className="v-timeline-item"
              key={i}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.15 }}
            >
              <motion.div className="v-timeline-icon" variants={iconPop} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                {step.icon}
              </motion.div>

              <div className="v-timeline-content">
                <span className="v-timeline-date">{step.date}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Workflow;
