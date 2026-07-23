import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ShinyText from "./ShinyText";

const events = [
  {
    date:  "Jul-23",
    phase: "01",
    code:  "SIGNAL",
    title: "Registration Opens",
    note:  "Assemble your crew. The portal activates — first teams in gain tactical advantage.",
    icon:  "⬡",
    color: "#8DF6FF",
    glow:  "rgba(141,246,255,0.25)",
  },
  {
    date:  "Jul-31",
    phase: "02",
    code:  "LOCK",
    title: "Registration Closes",
    note:  "All squads sealed. Final team details locked into the system.",
    icon:  "◈",
    color: "#B8A5FF",
    glow:  "rgba(184,165,255,0.25)",
  },
  {
    date:  "Aug 02-05",
    phase: "03",
    code:  "SCAN",
    title: "Evaluation Period",
    note:  "Ideas reviewed for clarity, courage, and real-world possibility.",
    icon:  "◎",
    color: "#CA8CFF",
    glow:  "rgba(202,140,255,0.25)",
  },
  {
    date:  "Aug 06",
    phase: "04",
    code:  "SELECT",
    title: "Shortlist Announced",
    note:  "Selected teams receive next-level coordinates and entry clearance.",
    icon:  "✦",
    color: "#8DF6FF",
    glow:  "rgba(141,246,255,0.25)",
  },
  {
    date:  "Aug 07-12",
    phase: "05",
    code:  "BUILD",
    title: "Prototype Sprint",
    note:  "Make the invisible real. Test, iterate, ship.",
    icon:  "⟁",
    color: "#B8A5FF",
    glow:  "rgba(184,165,255,0.25)",
  },
  {
    date:  "Aug 13",
    phase: "06",
    code:  "LAUNCH",
    title: "Finale & Awards",
    note:  "Present your work. Celebrate the teams that moved furthest.",
    icon:  "◆",
    color: "#CA8CFF",
    glow:  "rgba(202,140,255,0.25)",
  },
];

function MilestoneCard({ event, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="tl-card"
      style={{ "--card-glow": event.glow, "--card-color": event.color }}
      initial={{ opacity: 0, y: 48, scale: 0.93 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Top bar */}
      <div className="tl-card-topbar">
        <span className="tl-phase-badge">PHASE {event.phase}</span>
        <span className="tl-code-tag">{event.code}</span>
      </div>

      {/* Icon orb */}
      <div className="tl-orb">
        <span className="tl-orb-pulse" />
        <span className="tl-orb-icon">{event.icon}</span>
      </div>

      {/* Content */}
      <div className="tl-card-body">
        <time className="tl-date">{event.date}</time>
        <h3 className="tl-title">{event.title}</h3>
        <p className="tl-note">{event.note}</p>
      </div>

      {/* Bottom index stripe */}
      <div className="tl-card-footer">
        <span className="tl-index">{String(index + 1).padStart(2, "0")} / 06</span>
        <span className="tl-dot-row">
          {events.map((_, i) => (
            <span key={i} className={`tl-mini-dot ${i === index ? "tl-mini-dot-active" : ""}`} />
          ))}
        </span>
      </div>

      {/* Hover shimmer */}
      <span className="tl-shimmer" aria-hidden />
    </motion.div>
  );
}

function Timeline() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true });

  return (
    <section className="tl-section" id="timeline">
      {/* Section header */}
      <div className="tl-header" ref={headingRef}>
        <motion.p
          className="tl-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          HACKZEN'26 / EVENT JOURNEY
        </motion.p>
        <motion.h2
          className="tl-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <ShinyText text="Six milestones. One journey to build." speed={3} />
        </motion.h2>
        <motion.p
          className="tl-subhead"
          initial={{ opacity: 0, y: 14 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Every phase in the order it unfolds. Stay sharp.
        </motion.p>
      </div>

      {/* Runway */}
      <div className="tl-runway-wrap">
        {/* Connector rail */}
        <div className="tl-rail" aria-hidden>
          <span className="tl-rail-glow" />
        </div>

        <div className="tl-runway">
          {events.map((event, i) => (
            <MilestoneCard key={event.phase} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
