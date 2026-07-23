import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./Countdown.css";

const TARGET = new Date("2026-08-13T09:00:00").getTime();

function getDiff() {
  const now = Date.now();
  const diff = Math.max(0, TARGET - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
    total: diff,
  };
}

// Each ring config: radius, color, max value, rotation speed direction
const RINGS = [
  { label: "DAYS",  key: "days",    r: 130, max: 365, color: "#D9FF3F", speed: 18,  dir: 1  },
  { label: "HRS",   key: "hours",   r: 100, max: 24,  color: "#8DF6FF", speed: 12,  dir: -1 },
  { label: "MINS",  key: "minutes", r: 70,  max: 60,  color: "#CA8CFF", speed: 8,   dir: 1  },
  { label: "SECS",  key: "seconds", r: 40,  max: 60,  color: "#FF6B5E", speed: 3,   dir: -1 },
];

function OrbitRing({ r, color, fraction, value, label, speed, dir, size }) {
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * r;
  const strokeDash = circumference * fraction;
  // dot angle based on fraction * 360, animated via CSS
  const dotAngle = fraction * 360 * dir;

  return (
    <g>
      {/* Track ring */}
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke={color}
        strokeWidth="1"
        opacity="0.08"
      />
      {/* Progress arc */}
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray={`${strokeDash} ${circumference}`}
        strokeDashoffset="0"
        transform={`rotate(-90 ${cx} ${cy})`}
        opacity="0.5"
        style={{ transition: "stroke-dasharray 1s linear" }}
      />
      {/* Orbiting dot */}
      <circle
        cx={cx + r * Math.cos((fraction * 360 - 90) * (Math.PI / 180))}
        cy={cy + r * Math.sin((fraction * 360 - 90) * (Math.PI / 180))}
        r="4"
        fill={color}
        style={{
          filter: `drop-shadow(0 0 6px ${color})`,
          transition: "cx 1s linear, cy 1s linear",
        }}
      />
      {/* Dot glow halo */}
      <circle
        cx={cx + r * Math.cos((fraction * 360 - 90) * (Math.PI / 180))}
        cy={cy + r * Math.sin((fraction * 360 - 90) * (Math.PI / 180))}
        r="8"
        fill={color}
        opacity="0.15"
        style={{ transition: "cx 1s linear, cy 1s linear" }}
      />
    </g>
  );
}

export default function Countdown() {
  const [time, setTime] = useState(getDiff);

  useEffect(() => {
    const id = setInterval(() => {
      setTime(getDiff());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  if (time.total === 0) {
    return (
      <motion.div
        className="countdown-orbit-live"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="countdown-live-badge">
          <span className="countdown-live-dot" />
          EVENT LIVE
        </div>
        <span className="countdown-live-text">HackZen'26 is happening now</span>
      </motion.div>
    );
  }

  const SIZE = 300;
  const cx = SIZE / 2;
  const cy = SIZE / 2;

  return (
    <motion.div
      className="countdown-orbit"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <svg
        className="countdown-orbit-svg"
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width={SIZE}
        height={SIZE}
      >
        {/* Rings — outermost first so inner renders on top */}
        {RINGS.map((ring) => (
          <OrbitRing
            key={ring.key}
            r={ring.r}
            color={ring.color}
            fraction={time[ring.key] / ring.max}
            value={time[ring.key]}
            label={ring.label}
            speed={ring.speed}
            dir={ring.dir}
            size={SIZE}
          />
        ))}

        {/* Center display — cycles through units */}
        <CenterDisplay time={time} cx={cx} cy={cy} />
      </svg>

      {/* Legend below */}
      <div className="countdown-orbit-legend">
        {RINGS.map((ring) => (
          <div key={ring.key} className="orbit-legend-item">
            <span className="orbit-legend-dot" style={{ background: ring.color, boxShadow: `0 0 6px ${ring.color}` }} />
            <span className="orbit-legend-value" style={{ color: ring.color }}>
              {String(time[ring.key]).padStart(2, "0")}
            </span>
            <span className="orbit-legend-label">{ring.label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function CenterDisplay({ time, cx, cy }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const units = [
    { value: time.days,    label: "DAYS",  color: "#D9FF3F" },
    { value: time.hours,   label: "HRS",   color: "#8DF6FF" },
    { value: time.minutes, label: "MINS",  color: "#CA8CFF" },
    { value: time.seconds, label: "SECS",  color: "#FF6B5E" },
  ];

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % 4);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  const active = units[activeIdx];

  return (
    <>
      {/* Center glow */}
      <circle cx={cx} cy={cy} r="28" fill={active.color} opacity="0.06" />
      <circle cx={cx} cy={cy} r="20" fill={active.color} opacity="0.04" />

      {/* Number */}
      <text
        x={cx} y={cy - 4}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={active.color}
        fontSize="28"
        fontWeight="800"
        fontFamily="'JetBrains Mono', monospace"
        style={{ filter: `drop-shadow(0 0 10px ${active.color})` }}
      >
        {String(active.value).padStart(2, "0")}
      </text>

      {/* Label */}
      <text
        x={cx} y={cy + 18}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={active.color}
        fontSize="7"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
        letterSpacing="2"
        opacity="0.8"
      >
        {active.label}
      </text>
    </>
  );
}
