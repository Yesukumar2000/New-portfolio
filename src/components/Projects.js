import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Projects = () => {
  const projects = [
    {
      id: 1,
      name: 'IntellaSphere',
      subtitle: 'Digital Marketing Platform',
      role: 'Frontend Developer — Led UI/UX redesign and component architecture',
      icon: 'fa-bullhorn',
      image: null,
      tech: ['HTML', 'CSS', 'JavaScript', 'Angular', 'Ext.js', 'RESTful APIs'],
      points: [
        'Built secure email system with attachment support and interactive media library',
        'Drove 20% increase in user engagement through improved accessibility and reusable components',
      ],
      liveUrl: null,
      githubUrl: 'https://github.com/yesukumar2000',
    },
    {
      id: 2,
      name: 'EquityBrix',
      subtitle: 'Real Estate Investment Platform',
      role: 'Frontend Developer — Built investor-facing property search and listing UI',
      icon: 'fa-building',
      image: null,
      tech: ['React.js', 'Material UI', 'JavaScript', 'RESTful APIs'],
      points: [
        'Developed property search with advanced filters serving investor listings',
        'Debugged production issues and improved platform stability with fully responsive UI',
      ],
      liveUrl: null,
      githubUrl: 'https://github.com/yesukumar2000',
    },
    {
      id: 3,
      name: 'Cowells E-Commerce',
      subtitle: 'Full-Stack E-Commerce Website',
      role: 'Full Stack Developer — End-to-end development from cart to checkout',
      icon: 'fa-shopping-cart',
      image: "/images/cowells.png",
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'HTML', 'CSS'],
      points: [
        'Built full-stack e-commerce with dynamic banners, cart, and checkout flow',
        'Integrated 4 payment gateways: PayPal, Stripe, Razorpay, Worldpay',
      ],
      liveUrl: "https://cowells.com/",
      githubUrl: 'https://github.com/yesukumar2000',
    },
    {
      id: 4,
      name: 'ZestFindz',
      subtitle: 'E-Commerce Platform',
      role: 'Full Stack Developer — Designed product pages and optimized backend',
      icon: 'fa-store',
      image: '/images/zestfindz.png',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
      points: [
        'Designed and built complete product page UI from scratch',
        'Optimized MongoDB queries and REST APIs, cutting average response times',
      ],
      liveUrl: 'https://zestfindz.com/',
      githubUrl: 'https://github.com/yesukumar2000',
    },
    {
      id: 5,
      name: 'YuvaRide',
      subtitle: 'Ride-Sharing Admin Panel',
      role: 'Full Stack Developer — Built ride assignment APIs and admin dashboard',
      icon: 'fa-route',
      image: '/images/yuvaride.png',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
      points: [
        'Built admin dashboard with revenue charts, ride stats, and driver management',
        'Integrated mobile app APIs and backend endpoints for ride assignment workflows',
      ],
      liveUrl: 'https://admin.yuvaride.com/dashboard',
      githubUrl: 'https://github.com/yesukumar2000',
    },
    {
      id: 6,
      name: 'Field Promoter App',
      subtitle: 'Full-Stack Internal Tool',
      role: 'Full Stack Developer — Built complete frontend UI and backend APIs',
      icon: 'fa-clipboard-user',
      image: null,
      tech: ['React.js', 'Node.js', 'Express.js', 'REST APIs'],
      points: [
        'Built full-stack Field Promoter App — frontend UI plus backend API endpoints',
        'Designed REST APIs with Node.js and Express.js serving both web and mobile clients',
      ],
      liveUrl: null,
      githubUrl: 'https://github.com/yesukumar2000',
    },
    {
      id: 7,
      name: 'PoolPal',
      subtitle: 'Ride-Sharing Admin Panel',
      role: 'Full Stack Developer — Built admin dashboard and OTP booking flow',
      icon: 'fa-car',
      image: '/images/poolpal.png',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      points: [
        'Developed admin panel managing rides, drivers, users, and revenue dashboards',
        'Implemented OTP-based booking flow, reducing booking failures and improving support visibility',
      ],
      liveUrl: null,
      githubUrl: 'https://github.com/yesukumar2000',
    },
    {
      id: 8,
      name: 'User Management System',
      subtitle: 'Personal Project',
      role: 'Solo Developer — Full-stack design, auth, and task management',
      icon: 'fa-users-cog',
      image: null,
      tech: ['React.js', 'Node.js', 'Express.js', 'JWT Auth'],
      points: [
        'Built registration, JWT authentication, and profile management from scratch',
        'Added task assignment and leave tracking, demonstrating end-to-end CRUD capabilities',
      ],
      liveUrl: null,
      githubUrl: 'https://github.com/yesukumar2000',
    },
  ];

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header fade-in">
          <h2>My Projects</h2>
          <p>Real-world products I've built and shipped</p>
          <div className="section-divider"></div>
        </div>

        <div className="projects-swiper fade-in">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={3}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 15 },
              600: { slidesPerView: 2, spaceBetween: 20 },
              968: { slidesPerView: 3, spaceBetween: 30 },
            }}
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                <div className="project-card">
                  <div className={`project-image ${project.image ? 'has-screenshot' : ''}`}>
                    {project.image ? (
                      <img src={project.image} alt={project.name} loading="lazy" />
                    ) : (
                      <i className={`fas ${project.icon}`}></i>
                    )}
                    <div className="project-overlay">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                          <i className="fas fa-external-link-alt"></i>
                        </a>
                      )}
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <i className="fab fa-github"></i>
                      </a>
                    </div>
                  </div>
                  <div className="project-info">
                    <h3>
                      {project.name}
                      {project.liveUrl && <span className="live-badge">Live</span>}
                    </h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <p className="project-role"><i className="fas fa-user-tag"></i> {project.role}</p>
                    <ul className="project-points">
                      {project.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                    <div className="project-tech">
                      {project.tech.map(t => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Projects;
