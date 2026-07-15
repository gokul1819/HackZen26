import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const lines = [
  { type: "login", text: "Last login: HackZen on Tue Jul 14 09:00:00 2026" },
  { type: "command", text: "$ cat rules.txt" },
  { type: "rules", text: "" },
  { type: "rule", text: "1. Each team must have exactly 5 members, including at least one boy and one girl." },
  { type: "rule", text: "2. A participant can register and compete in only one team." },
  { type: "rule", text: "3. All participants must carry a valid College ID and report on time." },
  { type: "rule", text: "4. Projects must be original and aligned with the selected hackathon theme." },
  { type: "rule", text: "5. Copied projects, public repositories, or plagiarized code will lead to immediate disqualification." },
  { type: "rule", text: "6. Open-source libraries and AI tools are allowed only as development support, not as complete solutions." },
  { type: "rule", text: "7. Projects must be submitted before the official submission deadline." },
  { type: "rule", text: "8. Each team must present a working prototype and explain its implementation and impact." },
  { type: "rule", text: "9. All team members must attend the final presentation and judging session." },
  { type: "rule", text: "10. Maintain professionalism and respect throughout the event; judges' decisions are final." },
  { type: "blank", text: "" },
  { type: "prompt", text: "$" },
];

function RulesTerminal() {
  const [visibleLines, setVisibleLines] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [typingStarted, setTypingStarted] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!typingStarted) return;
    if (currentLine >= lines.length) return;

    const line = lines[currentLine];

    if (line.type === "rule" || line.type === "login" || line.type === "command") {
      if (currentChar < line.text.length) {
        const timer = setTimeout(() => {
          setVisibleLines((prev) => {
            const updated = [...prev];
            updated[currentLine] = line.text.substring(0, currentChar + 1);
            return updated;
          });
          setCurrentChar((prev) => prev + 1);
        }, 20);
        return () => clearTimeout(timer);
      } else {
        const delay = line.type === "command" ? 400 : line.type === "login" ? 300 : 150;
        const timer = setTimeout(() => {
          setCurrentLine((prev) => prev + 1);
          setCurrentChar(0);
        }, delay);
        return () => clearTimeout(timer);
      }
    } else {
      const timer = setTimeout(() => {
        setVisibleLines((prev) => {
          const updated = [...prev];
          updated[currentLine] = line.text;
          return updated;
        });
        setCurrentLine((prev) => prev + 1);
      }, line.type === "blank" ? 100 : 50);
      return () => clearTimeout(timer);
    }
  }, [currentLine, currentChar, typingStarted]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [visibleLines]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !typingStarted) {
          startTyping();
        }
      },
      { threshold: 0.3 }
    );

    const el = bodyRef.current?.closest(".mac-terminal");
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, [typingStarted]);

  const startTyping = () => {
    if (!typingStarted) {
      setTypingStarted(true);
      setVisibleLines(new Array(lines.length).fill(""));
    }
  };

  return (
    <section className="section rules-section" id="rules">
      <div className="container">
        <div className="section-header">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Rules &{" "}
            <span
              style={{
                background: "var(--gradient-2)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Guidelines
            </span>
          </motion.h2>
          <p>Please read carefully before registering</p>
        </div>

        <motion.div
          className="mac-terminal"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="mac-terminal-header">
            <div className="mac-buttons">
              <span className="mac-btn close" />
              <span className="mac-btn minimize" />
              <span className="mac-btn maximize" />
            </div>
            <div className="mac-title">rules.txt — Terminal</div>
          </div>

          <div className="mac-terminal-body" ref={bodyRef}>
            {visibleLines.map((line, i) => {
              if (i >= currentLine && line === "") return null;

              if (lines[i].type === "login") {
                return (
                  <div key={i} className="term-line login">
                    <span className="login-text">{line}</span>
                  </div>
                );
              }

              if (lines[i].type === "command") {
                return (
                  <div key={i} className="term-line command">
                    <span className="prompt">$</span>
                    <span className="cmd-text">{line.replace("$ ", "")}</span>
                  </div>
                );
              }

              if (lines[i].type === "rule") {
                return (
                  <div key={i} className="term-line rule">
                    <span>{line}</span>
                  </div>
                );
              }

              if (lines[i].type === "blank") {
                return <div key={i} className="term-line blank" />;
              }

              if (lines[i].type === "prompt") {
                return (
                  <div key={i} className="term-line prompt-line">
                    <span className="prompt">$</span>
                    <span className="block-cursor">&nbsp;</span>
                  </div>
                );
              }

              return null;
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default RulesTerminal;
