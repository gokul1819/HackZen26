import { AnimatePresence, motion, useAnimation } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const LOGOS = [
  {
    src:    "/assets/skcet.png",
    alt:    "SKCET",
    org:    "SRI KRISHNA COLLEGE OF",
    sub:    "Engineering & Technology",
    tag:    "PRESENTING INSTITUTION",
    accent: "#8DF6FF",
    glow:   "rgba(141,246,255,.5)",
    orbBg:  "rgba(141,246,255,.06)",
  },
  {
    src:    "/assets/dsc.png",
    alt:    "AI & DS",
    org:    "ARTIFICIAL INTELLIGENCE",
    sub:    "& Data Science — SKCET",
    tag:    "ORGANISING DEPARTMENT",
    accent: "#83BFFF",
    glow:   "rgba(92,148,255,.5)",
    orbBg:  "rgba(92,148,255,.06)",
    round:  true,
  },
  {
    src:    "/assets/zx.png",
    alt:    "ZenX",
    org:    "TEAM ZENX",
    sub:    "Presenting HackZen'26",
    tag:    "PRESENTING TEAM",
    accent: "#CA8CFF",
    glow:   "rgba(202,140,255,.5)",
    orbBg:  "rgba(202,140,255,.06)",
  },
];

const SLIDE_MS = 2600;

export default function LaunchScreen({ onEnter }) {
  const [slide, setSlide]       = useState(0);
  const [phase, setPhase]       = useState("in");   // in | hold | out | warp
  const [progress, setProgress] = useState(0);
  const warpCtrl                = useAnimation();
  const rafRef                  = useRef(null);
  const startRef                = useRef(null);
  const warpFiredRef            = useRef(false);

  /* ── Slide timer ── */
  useEffect(() => {
    setPhase("in");
    setProgress(0);

    const holdStart = setTimeout(() => {
      setPhase("hold");
      startRef.current = Date.now();

      const tick = () => {
        const pct = Math.min((Date.now() - startRef.current) / SLIDE_MS, 1);
        setProgress(pct);
        if (pct < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setPhase("out");
          setTimeout(() => {
            if (slide < LOGOS.length - 1) {
              setSlide(s => s + 1);
            } else {
              // Last slide done — warp straight into the site
              if (!warpFiredRef.current) {
                warpFiredRef.current = true;
                setPhase("warp");
                warpCtrl.start({
                  opacity: 0, scale: 1.12, filter: "blur(22px)",
                  transition: { duration: 0.7, ease: [0.4, 0, 1, 1] },
                }).then(onEnter);
              }
            }
          }, 420);
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    }, 500);

    return () => {
      clearTimeout(holdStart);
      cancelAnimationFrame(rafRef.current);
    };
  }, [slide]);

  const logo = LOGOS[slide];

  return (
    <motion.div
      className="czl-root"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* ── Ambient background ── */}
      <div className="czl-grid" aria-hidden />
      <div className="czl-scanner" aria-hidden />

      {/* Accent orb that changes colour per logo */}
      <AnimatePresence>
        <motion.div
          key={slide}
          className="czl-slide-orb"
          style={{ background: logo.glow }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          aria-hidden
        />
      </AnimatePresence>
      <div className="czl-orb czl-orb-b" aria-hidden />

      {/* ── Dot progress indicators ── */}
      <div className="czl-dots" aria-label="step">
        {LOGOS.map((_, i) => (
          <span
            key={i}
            className={`czl-dot ${i === slide ? "czl-dot-active" : i < slide ? "czl-dot-done" : ""}`}
          />
        ))}
      </div>

      {/* ── Warp streaks overlay ── */}
      <AnimatePresence>
        {phase === "warp" && (
          <motion.div className="czl-warp-field" initial={{ opacity: 0 }} animate={{ opacity: 1 }} aria-hidden>
            {Array.from({ length: 32 }).map((_, i) => (
              <span key={i} className="czl-warp-streak" style={{ "--i": i }} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Main warpable area ── */}
      <motion.div className="czl-fs-stage" animate={warpCtrl}>
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            className="czl-fs-slide"
            initial={{ opacity: 0, scale: 0.88, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.06, y: -30 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Tag */}
            <motion.p
              className="czl-fs-tag"
              style={{ color: logo.accent }}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              {logo.tag}
            </motion.p>

            {/* Giant ring frame */}
            <div
              className="czl-fs-ring-frame"
              style={{ "--accent": logo.accent, "--glow": logo.glow, "--orb-bg": logo.orbBg }}
            >
              <span className="czl-fs-aura" aria-hidden />
              <span className="czl-fs-ring czl-fs-r1" aria-hidden />
              <span className="czl-fs-ring czl-fs-r2" aria-hidden />
              <span className="czl-fs-ring czl-fs-r3" aria-hidden />
              <div className="czl-fs-disc">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className={`czl-fs-img${logo.round ? " czl-fs-img-round" : ""}`}
                />
              </div>
            </div>

            {/* Org name */}
            <motion.div
              className="czl-fs-text"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.45 }}
            >
              <h2 className="czl-fs-org" style={{ color: logo.accent }}>{logo.org}</h2>
              <p className="czl-fs-sub">{logo.sub}</p>
            </motion.div>

            {/* Progress bar */}
            <div className="czl-fs-progress">
              <div
                className="czl-fs-fill"
                style={{
                  width: `${progress * 100}%`,
                  background: `linear-gradient(90deg, ${logo.accent}, ${logo.glow})`,
                  boxShadow: `0 0 12px ${logo.glow}`,
                }}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
