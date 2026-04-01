import React from 'react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: 'MERN Stack Developer',
      company: 'TechLand IT Solutions, Hyderabad',
      duration: 'Jun 2025 – Present',
      current: true,
      points: [
        'Architected and built frontend + backend for ZestFindz, PoolPal, and YuvaRide using React.js, Node.js, Express, and MongoDB',
        'Designed REST APIs with JWT authentication for the Field Promoter App, serving both web and mobile clients',
        'Developed PoolPal admin panel with OTP-based booking flow, reducing booking failures and improving support visibility',
        'Optimized MongoDB aggregation pipelines and indexed queries, cutting average API response times by 30%',
      ],
    },
    {
      id: 2,
      role: 'MERN Stack Developer',
      company: 'Guna Technologies Pvt Ltd, Hyderabad',
      duration: 'Dec 2024 – Mar 2025',
      points: [
        'Drove 60% increase in project growth metrics through dynamic banner management and improved checkout UX',
        'Built location-based dynamic delivery pricing at checkout, integrating Google Maps API with Express middleware',
        'Integrated 4 payment gateways (PayPal, Stripe, Razorpay, Worldpay) with webhook-based order confirmation',
        'Designed RESTful APIs for admin dashboard serving dynamic content to React frontend',
      ],
    },
    {
      id: 3,
      role: 'Frontend Developer (React.js)',
      company: 'LSN Software Pvt Ltd, Hyderabad',
      duration: 'Feb 2023 – Feb 2024',
      points: [
        'Achieved 20% increase in user engagement on IntellaSphere platform by leading UI/UX redesign focused on accessibility',
        'Built custom interactive media library with drag-and-drop attachments, improving content creator workflow',
        'Developed reusable React.js component library, reducing feature development time across the team',
        'Integrated RESTful API endpoints for secure email system with attachment support',
      ],
    },
  ];

  const education = {
    degree: 'B.Sc. in Statistics',
    institution: 'Vignan Degree and PG College, Guntur, AP',
    year: '2022',
  };

  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Experience</h2>
          <p>My professional journey</p>
          <div className="section-divider"></div>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className="timeline-item fade-in"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">
                  {exp.current && <i className="fas fa-circle" style={{ fontSize: '0.5rem', marginRight: '6px', color: '#10B981' }}></i>}
                  {exp.duration}
                </span>
                <h3>{exp.role}</h3>
                <h4>{exp.company}</h4>
                <ul>
                  {exp.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="timeline-item timeline-education fade-in" style={{ transitionDelay: '450ms' }}>
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <i className="fas fa-graduation-cap"></i>
              <span className="timeline-date">{education.year}</span>
              <h3>{education.degree}</h3>
              <h4>{education.institution}</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
