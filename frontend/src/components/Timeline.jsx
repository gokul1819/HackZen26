import { motion } from "framer-motion";

const events = [
  { date: "July 17", title: "Registration Opens" },
  { date: "July 30", title: "Registration Closes" },
  { date: "Aug 1–5", title: "Evaluation Period" },
  { date: "Aug 6", title: "Top 30 Teams Announced", current: true },
  { date: "Aug 1–12", title: "Prototype Building" },
  { date: "Aug 13", title: "Final Presentation & Awards" },
];

function Timeline() {
  return (
    <section className="section" id="timeline">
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
          <p>Important dates — mark your calendar</p>
        </div>

        <div className="tl">
          <motion.div
            className="tl__line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />

          {events.map((e, i) => {
            const side = i % 2 === 0 ? "left" : "right";
            
            const cardEl = (
              <motion.div
                className="tl__card"
                initial={{ opacity: 0, x: side === "left" ? -50 : 50, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -4,
                  boxShadow: "0 12px 40px rgba(37, 99, 235, 0.12)",
                }}
              >
                <span className="tl__date">{e.date}</span>
                <h4 className="tl__title">{e.title}</h4>
              </motion.div>
            );

            const nodeEl = (
              <motion.div
                className="tl__node"
                initial={{ scale: 0, rotate: -90 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.08 + 0.1,
                  type: "spring",
                  stiffness: 260,
                  damping: 16,
                }}
              >
                <span className="tl__num">{String(i + 1).padStart(2, "0")}</span>
              </motion.div>
            );

            const spacerEl = <div className="tl__spacer" />;

            return (
              <div className={`tl__row tl__row--${side}`} key={i}>
                {side === "left" ? (
                  <>
                    {cardEl}
                    {nodeEl}
                    {spacerEl}
                  </>
                ) : (
                  <>
                    {spacerEl}
                    {nodeEl}
                    {cardEl}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
