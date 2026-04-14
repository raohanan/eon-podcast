import "./AnimatedBackground.css";

export function AnimatedBackground() {
  return (
    <div className="animated-bg" aria-hidden="true">
      {/* Gradient Mesh Orbs */}
      <div className="animated-bg__orb animated-bg__orb--1" />
      <div className="animated-bg__orb animated-bg__orb--2" />
      <div className="animated-bg__orb animated-bg__orb--3" />
      <div className="animated-bg__orb animated-bg__orb--4" />
      <div className="animated-bg__orb animated-bg__orb--5" />

      {/* Atmospheric Particles */}
      <div className="animated-bg__particles">
        <div className="animated-bg__particle" />
        <div className="animated-bg__particle" />
        <div className="animated-bg__particle" />
        <div className="animated-bg__particle" />
        <div className="animated-bg__particle" />
        <div className="animated-bg__particle" />
        <div className="animated-bg__particle" />
        <div className="animated-bg__particle" />
      </div>

      {/* Noise grain overlay */}
      <div className="animated-bg__noise" />
    </div>
  );
}
