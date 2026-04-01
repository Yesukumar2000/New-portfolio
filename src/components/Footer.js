import React from 'react';
import Logo from './Logo';

const Footer = () => {
  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

  const handleNavClick = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo"><Logo size={48} /></div>
            <p className="footer-tagline">Crafting scalable web solutions from frontend to backend</p>
            <div className="footer-socials">
              <a href="https://github.com/yesukumar2000" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://linkedin.com/in/yesukumarb" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="mailto:kumaryesu2000@gmail.com" aria-label="Email">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <div className="footer-links">
              {navItems.map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}>
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Get In Touch */}
          <div className="footer-col">
            <h4>Get In Touch</h4>
            <div className="footer-contact-list">
              <a href="mailto:kumaryesu2000@gmail.com">
                <i className="fas fa-envelope"></i> kumaryesu2000@gmail.com
              </a>
              <a href="tel:+917995976215">
                <i className="fas fa-phone"></i> +91-799-597-6215
              </a>
              <span>
                <i className="fas fa-map-marker-alt"></i> Hyderabad, Telangana, India
              </span>
              <a href="/Yesukumar-Full-Stack-Developer.pdf" download className="footer-resume-link">
                <i className="fas fa-file-pdf"></i> Download Resume
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Yesukumar Bhuvanagiri. All rights reserved.</p>
          <p className="footer-availability">
            <span className="footer-dot"></span> Available to Join Immediately
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
