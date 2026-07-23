import Galaxy from "./Galaxy";

function AnimatedBackground() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: -1,
      }}
    >
      <Galaxy
        transparent={true}
        hueShift={220}
        saturation={0.2}
        glowIntensity={0.6}
        density={1.5}
        starSpeed={0.5}
        speed={0.8}
        twinkleIntensity={0.4}
        rotationSpeed={0.05}
        mouseInteraction={true}
        mouseRepulsion={true}
        repulsionStrength={2}
      />
    </div>
  );
}

export default AnimatedBackground;
