import { useEffect, useRef } from "react";

function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let w, h;
    let lastTime = 0;
    const FPS_INTERVAL = 1000 / 30;

    const mouse = { x: -1000, y: -1000, active: false };
    const letterNodes = [];
    const scatteredNodes = [];
    const sparkles = [];
    const shootingStars = [];
    let CONNECT_DIST = 120;
    let nodeScale = 1;
    const MOUSE_DIST = 220;

    function getLetterDefs() {
      const lw = w * 0.14;
      const lh = Math.min(h * 0.4, lw * 1.63);
      const gap = w * 0.03;
      const total = lw * 5 + gap * 4;
      const ox = (w - total) / 2;
      const oy = (h - lh) / 2;

      function p(li, x, y) {
        return { x: ox + li * (lw + gap) + x * lw, y: oy + y * lh, li };
      }

      return [
        // S
        p(0,0.85,0.05), p(0,0.55,0.05), p(0,0.2,0.05),
        p(0,0.12,0.15), p(0,0.12,0.3),
        p(0,0.2,0.45), p(0,0.5,0.48), p(0,0.8,0.48),
        p(0,0.88,0.6), p(0,0.88,0.75),
        p(0,0.8,0.88), p(0,0.5,0.92), p(0,0.15,0.92),

        // K — vertical stem + upper/lower diagonal arms
        p(1,0.1,0.05), p(1,0.1,0.2), p(1,0.1,0.35),
        p(1,0.1,0.5), p(1,0.1,0.65),
        p(1,0.1,0.8), p(1,0.1,0.92),
        p(1,0.3,0.35), p(1,0.5,0.2), p(1,0.7,0.1), p(1,0.9,0.05),
        p(1,0.3,0.65), p(1,0.5,0.8), p(1,0.7,0.9), p(1,0.9,0.92),

        // C
        p(2,0.85,0.05), p(2,0.55,0.05), p(2,0.25,0.12),
        p(2,0.12,0.3), p(2,0.12,0.48),
        p(2,0.12,0.65), p(2,0.12,0.8),
        p(2,0.25,0.88), p(2,0.55,0.92), p(2,0.85,0.92),

        // E — vertical spine + three bars with intermediates
        p(3,0.12,0.05), p(3,0.12,0.2), p(3,0.12,0.35),
        p(3,0.12,0.5), p(3,0.12,0.65),
        p(3,0.12,0.8), p(3,0.12,0.92),
        p(3,0.35,0.05), p(3,0.6,0.05), p(3,0.85,0.05),
        p(3,0.35,0.48), p(3,0.6,0.48),
        p(3,0.35,0.92), p(3,0.6,0.92), p(3,0.85,0.92),

        // T — top bar + vertical stem with intermediates
        p(4,0.12,0.05), p(4,0.28,0.05), p(4,0.42,0.05),
        p(4,0.5,0.05), p(4,0.58,0.05),
        p(4,0.72,0.05), p(4,0.85,0.05),
        p(4,0.5,0.2), p(4,0.5,0.35),
        p(4,0.5,0.5), p(4,0.5,0.65),
        p(4,0.5,0.8), p(4,0.5,0.92),
      ];
    }

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      nodeScale = w < 480 ? 0.65 : 1;
      const lw = w * 0.14;
      CONNECT_DIST = Math.max(25, Math.min(120, lw * 1.5));
    }

    function onMouseMove(e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }

    function onMouseLeave() {
      mouse.active = false;
    }

    function createNodes() {
      letterNodes.length = 0;
      scatteredNodes.length = 0;

      if (w >= 768) {
        const pts = getLetterDefs();
        pts.forEach((t) => {
          letterNodes.push({
            x: t.x, y: t.y,
            tx: t.x, ty: t.y,
            vx: 0, vy: 0,
            r: (2.2 + Math.random() * 0.8) * nodeScale,
            baseR: 0,
            pulse: Math.random() * Math.PI * 2,
            pulseSpeed: 0.02 + Math.random() * 0.01,
            mouseForce: 0,
            li: t.li,
          });
        });
        letterNodes.forEach((n) => { n.baseR = n.r; });
      }

      const scatteredCount = w < 768 ? 40 : 75;

      for (let i = 0; i < scatteredCount; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        scatteredNodes.push({
          x, y,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: 2 + Math.random() * 2,
          baseR: 0,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.01 + Math.random() * 0.01,
          mouseForce: 0,
        });
      }
      scatteredNodes.forEach((n) => { n.baseR = n.r; });
    }

    function createSparkles() {
      sparkles.length = 0;
      for (let i = 0; i < 10; i++) {
        sparkles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.5 + Math.random() * 1,
          vy: -(0.02 + Math.random() * 0.03),
          vx: (Math.random() - 0.5) * 0.02,
          opacity: 0.03 + Math.random() * 0.03,
          flicker: Math.random() * Math.PI * 2,
          flickerSpeed: 0.02 + Math.random() * 0.02,
        });
      }
    }

    function createOneShootingStar() {
      const angle = Math.random() * Math.PI * 2;
      const speed = 5 + Math.random() * 5;
      const edge = Math.floor(Math.random() * 4);
      let x, y;
      if (edge === 0) { x = -10; y = Math.random() * h; }
      else if (edge === 1) { x = w + 10; y = Math.random() * h; }
      else if (edge === 2) { x = Math.random() * w; y = -10; }
      else { x = Math.random() * w; y = h + 10; }
      return {
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        trail: 60 + Math.random() * 50,
        r: 1.2 + Math.random() * 1.5,
        opacity: 0.3 + Math.random() * 0.3,
        life: 1,
        decay: 0.004 + Math.random() * 0.003,
      };
    }

    function createShootingStars() {
      shootingStars.length = 0;
      for (let i = 0; i < 3; i++) {
        const s = createOneShootingStar();
        s.x = Math.random() * w;
        s.y = Math.random() * h;
        shootingStars.push(s);
      }
    }

    function initAll() {
      createNodes();
      createSparkles();
      createShootingStars();
    }

    let frame = 0;

    function draw(timestamp) {
      animId = requestAnimationFrame(draw);
      const elapsed = timestamp - lastTime;
      if (elapsed < FPS_INTERVAL) return;
      lastTime = timestamp - (elapsed % FPS_INTERVAL);

      ctx.clearRect(0, 0, w, h);
      frame++;

      sparkles.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < -10) { s.y = h + 10; s.x = Math.random() * w; }
        if (s.x < -10) s.x = w + 10;
        if (s.x > w + 10) s.x = -10;
        s.flicker += s.flickerSpeed;
        const fo = s.opacity * (0.5 + Math.sin(s.flicker) * 0.5);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${fo})`;
        ctx.fill();
      });

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= s.decay;
        const spd = Math.sqrt(s.vx * s.vx + s.vy * s.vy);
        const tx = s.x - (s.vx / spd) * s.trail;
        const ty = s.y - (s.vy / spd) * s.trail;
        const g = ctx.createLinearGradient(tx, ty, s.x, s.y);
        g.addColorStop(0, "rgba(37, 99, 235, 0)");
        g.addColorStop(1, `rgba(37, 99, 235, ${s.opacity * s.life})`);
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = g;
        ctx.lineWidth = s.r;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${s.opacity * s.life * 0.6})`;
        ctx.fill();
        if (s.life <= 0 || s.x < -100 || s.x > w + 100 || s.y < -100 || s.y > h + 100) {
          shootingStars[i] = createOneShootingStar();
        }
      }

      if (mouse.active) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 100, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(99, 102, 241, 0.03)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(99, 102, 241, 0.4)";
        ctx.fill();
      }

      scatteredNodes.forEach((n) => {
        n.pulse += n.pulseSpeed;
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = w + 20;
        if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        if (n.y > h + 20) n.y = -20;

        if (mouse.active) {
          const mdx = mouse.x - n.x;
          const mdy = mouse.y - n.y;
          const md = Math.sqrt(mdx * mdx + mdy * mdy);
          if (md < MOUSE_DIST) {
            const f = 1 - md / MOUSE_DIST;
            n.x += mdx * f * 0.002;
            n.y += mdy * f * 0.002;
          }
        }

        const glow = 0.35 + Math.sin(n.pulse) * 0.15;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.baseR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${glow})`;
        ctx.fill();
      });

      letterNodes.forEach((n) => {
        n.pulse += n.pulseSpeed;

        const dx = n.tx - n.x;
        const dy = n.ty - n.y;
        n.vx += dx * 0.08;
        n.vy += dy * 0.08;
        n.vx *= 0.8;
        n.vy *= 0.8;
        n.x += n.vx;
        n.y += n.vy;

        if (mouse.active) {
          const mdx = mouse.x - n.x;
          const mdy = mouse.y - n.y;
          const md = Math.sqrt(mdx * mdx + mdy * mdy);
          if (md < MOUSE_DIST) {
            const f = 1 - md / MOUSE_DIST;
            n.mouseForce = Math.min(n.mouseForce + 0.05, 1);
            n.x += mdx * f * 0.003;
            n.y += mdy * f * 0.003;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(n.x, n.y);
            ctx.strokeStyle = `rgba(37, 99, 235, ${f * 0.4})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          } else {
            n.mouseForce = Math.max(n.mouseForce - 0.03, 0);
          }
        } else {
          n.mouseForce = Math.max(n.mouseForce - 0.03, 0);
        }

        const glow = 0.7 + Math.sin(n.pulse) * 0.15 + n.mouseForce * 0.2;
        const cr = n.baseR + n.mouseForce * 3;

        const idx = letterNodes.indexOf(n);
        for (let i = idx + 1; i < letterNodes.length; i++) {
          const n2 = letterNodes[i];
          if (n2.li !== n.li) continue;
          const cdx = n.x - n2.x;
          const cdy = n.y - n2.y;
          const cd = Math.sqrt(cdx * cdx + cdy * cdy);
          if (cd < CONNECT_DIST) {
            const a = (1 - cd / CONNECT_DIST) * 0.5;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = `rgba(37, 99, 235, ${a})`;
            ctx.lineWidth = 1.8 * nodeScale;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, cr + 10 * nodeScale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${glow * 0.04})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, cr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${glow * 0.35})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, cr + 5 * nodeScale, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(99, 102, 241, ${glow * 0.3})`;
        ctx.lineWidth = 1 * nodeScale;
        ctx.stroke();
      });
    }

    resize();
    initAll();
    animId = requestAnimationFrame(draw);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("resize", () => { resize(); initAll(); });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: -1,
      }}
    />
  );
}

export default AnimatedBackground;
