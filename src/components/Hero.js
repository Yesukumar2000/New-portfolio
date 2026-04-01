import React, { useState, useEffect, useMemo } from 'react';

const Hero = () => {
  const roles = useMemo(() => [
    'MERN Stack Developer',
    'React.js Specialist',
    'Full Stack Engineer',
    'API & Backend Developer',
  ], []);

  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
        if (charIndex + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setDisplayText(currentRole.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex, roles]);

  const particles = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 4 + 2}px`,
    delay: `${Math.random() * 15}s`,
    duration: `${Math.random() * 10 + 10}s`,
  })), []);

  // Grammar-aware prefix: "an" before vowel sounds, "a" otherwise
  const prefix = displayText && /^[aeiouAEIOU]/.test(displayText) ? 'an' : 'a';

  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>
      <div className="hero-particles">
        {particles.map(p => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>
      <div className="hero-content">
        <div className="open-to-work">
          <span className="dot"></span>
          Open to Work — Available Immediately
        </div>
        <h1>
          Hi, I'm
          <span className="name">Yesukumar Bhuvanagiri</span>
        </h1>
        <div className="hero-subtitle">
          I'm {prefix} <span className="typed-text">{displayText}</span>
          <span className="cursor"></span>
        </div>
        <p className="hero-tagline">
          I specialize in scalable REST APIs and full-stack e-commerce &amp; ride-sharing platforms
        </p>
        <p className="hero-tagline-sub">
          2+ years of enterprise experience with React, Node.js, Express &amp; MongoDB
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary" onClick={(e) => {
            e.preventDefault();
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            <i className="fas fa-briefcase"></i> View My Work
          </a>
          <a
            href="/Yesukumar-Full-Stack-Developer.pdf"
            className="btn-outline"
            download
          >
            <i className="fas fa-download"></i> Download Resume
          </a>
        </div>
        <div className="hero-socials">
          <a href="https://github.com/yesukumar2000" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fab fa-github"></i>
          </a>
          <a href="https://linkedin.com/in/yesukumarb" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="fab fa-linkedin-in"></i>
          </a>
        </div>
      </div>
      <div className="scroll-indicator" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
