import React, { useEffect, useState } from 'react';
import '../styles/Animations.css';

const FloatingElements = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // יצירת חלקיקים רנדומליים
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 8 + Math.random() * 7,
      tx: (Math.random() - 0.5) * 200,
      ty: -(Math.random() * 150 + 50)
    }));
    setParticles(newParticles);
  }, []);

  return (
    <>
      {/* ניירות מעופפים */}
      <div className="floating-papers">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={`paper-${i}`} className="paper" />
        ))}
      </div>

      {/* חלקיקים מרחפים */}
      <div className="floating-particles">
        {particles.map((particle) => (
          <div
            key={`particle-${particle.id}`}
            className="particle"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
              '--tx': `${particle.tx}px`,
              '--ty': `${particle.ty}px`
            }}
          />
        ))}
      </div>
    </>
  );
};

export default FloatingElements;
