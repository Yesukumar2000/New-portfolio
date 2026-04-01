import React from 'react';

const About = () => {
  const stats = [
    { number: '2+', label: 'Years Experience' },
    { number: '3', label: 'Companies' },
    { number: '5+', label: 'Projects Delivered' },
  ];

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header fade-in">
          <h2>About Me</h2>
          <p>Get to know me better</p>
          <div className="section-divider"></div>
        </div>
        <div className="about-grid">
          <div className="about-image fade-in">
            <div className="about-avatar">
              <div className="about-avatar-inner">
                YB
              </div>
            </div>
          </div>
          <div className="about-text fade-in">
            <h3>A Results-Driven MERN Stack Developer</h3>
            <p>
              I'm a passionate MERN Stack Developer with over 2 years of hands-on experience in
              building scalable, high-performance web applications. My expertise spans across
              React.js, Node.js, Express.js, and MongoDB — allowing me to craft seamless
              full-stack solutions from concept to deployment.
            </p>
            <p>
              I specialize in developing RESTful APIs, implementing secure authentication
              systems, and building responsive user interfaces that deliver exceptional user
              experiences. Having worked across agile teams at multiple companies, I bring a
              collaborative mindset and a strong focus on clean, maintainable code.
            </p>
            <div className="about-stats">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="stat-card fade-in"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
