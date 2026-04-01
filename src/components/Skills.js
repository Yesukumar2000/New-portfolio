import React, { useEffect, useRef, useState } from 'react';

const Skills = () => {
  const [animated, setAnimated] = useState(false);
  const sectionRef = useRef(null);

  const strongSkills = [
    { name: 'React.js', icon: 'fa-brands fa-react' },
    { name: 'JavaScript (ES6+)', icon: 'fa-brands fa-js' },
    { name: 'Node.js', icon: 'fa-brands fa-node-js' },
    { name: 'Express.js', icon: 'fa-solid fa-server' },
    { name: 'HTML5 / CSS3', icon: 'fa-brands fa-html5' },
    { name: 'RESTful APIs', icon: 'fa-solid fa-plug' },
    { name: 'MongoDB', icon: 'fa-solid fa-database' },
    { name: 'Tailwind CSS', icon: 'fa-solid fa-palette' },
  ];

  const comfortableSkills = [
    { name: 'Next.js', icon: 'fa-solid fa-forward' },
    { name: 'TypeScript', icon: 'fa-solid fa-code' },
    { name: 'Material UI', icon: 'fa-solid fa-layer-group' },
    { name: 'MySQL / SQL', icon: 'fa-solid fa-table' },
    { name: 'JWT Authentication', icon: 'fa-solid fa-shield-halved' },
    { name: 'Redux', icon: 'fa-solid fa-arrows-rotate' },
  ];

  const learningSkills = [
    { name: 'PostgreSQL', icon: 'fa-solid fa-database' },
    { name: 'Redis / Caching', icon: 'fa-solid fa-bolt' },
    { name: 'Docker', icon: 'fa-brands fa-docker' },
    { name: 'GraphQL', icon: 'fa-solid fa-diagram-project' },
  ];

  const tools = [
    'Git', 'GitHub', 'Postman', 'Swagger',
    'AWS', 'Vercel', 'Netlify', 'Render', 'Hostinger',
    'Jira', 'Redmine', 'Agile/Scrum',
  ];

  const softSkills = [
    'Problem-Solving', 'Debugging', 'Time Management',
    'Cross-functional Collaboration',
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true);
        }
      },
      { threshold: 0.2 }
    );

    const current = sectionRef.current;
    if (current) observer.observe(current);
    return () => { if (current) observer.unobserve(current); };
  }, [animated]);

  const renderSkillChips = (skills, level) => (
    <div className={`skill-chips ${animated ? 'animated' : ''}`}>
      {skills.map((skill, index) => (
        <div
          key={skill.name}
          className={`skill-chip skill-chip--${level}`}
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <i className={skill.icon}></i>
          <span>{skill.name}</span>
        </div>
      ))}
    </div>
  );

  return (
    <section className="section" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <h2>My Skills</h2>
          <p>Technologies and tools I work with</p>
          <div className="section-divider"></div>
        </div>

        <div className="skills-categories">
          <div className="skill-category fade-in">
            <div className="skill-category-header">
              <span className="skill-level-badge skill-level-badge--strong">
                <i className="fas fa-fire"></i> Strong
              </span>
              <span className="skill-level-desc">Daily drivers — production-proven</span>
            </div>
            {renderSkillChips(strongSkills, 'strong')}
          </div>

          <div className="skill-category fade-in">
            <div className="skill-category-header">
              <span className="skill-level-badge skill-level-badge--comfortable">
                <i className="fas fa-check-circle"></i> Comfortable
              </span>
              <span className="skill-level-desc">Used in projects — solid working knowledge</span>
            </div>
            {renderSkillChips(comfortableSkills, 'comfortable')}
          </div>

          <div className="skill-category fade-in">
            <div className="skill-category-header">
              <span className="skill-level-badge skill-level-badge--learning">
                <i className="fas fa-seedling"></i> Scalable
              </span>
              <span className="skill-level-desc">Actively exploring — building proficiency</span>
            </div>
            {renderSkillChips(learningSkills, 'learning')}
          </div>
        </div>

        <div className="skills-extra fade-in">
          <h3><i className="fas fa-tools"></i> Tools & DevOps</h3>
          <div className="pill-container">
            {tools.map(tool => (
              <span className="pill" key={tool}>{tool}</span>
            ))}
          </div>
        </div>

        <div className="skills-extra fade-in" style={{ marginTop: '30px' }}>
          <h3><i className="fas fa-users"></i> Soft Skills</h3>
          <div className="pill-container">
            {softSkills.map(skill => (
              <span className="pill" key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
