import React from 'react';
import './Skills.css';

const Skills = () => {
  const categories = [
    {
      icon: "fas fa-code",
      title: "Programming Languages",
      desc: "Computer Programming, Object Oriented Programming concepts."
    },
    {
      icon: "fas fa-database",
      title: "Database Management",
      desc: "SQL, Relational Database Design, and structures."
    },
    {
      icon: "fas fa-laptop-code",
      title: "Web Development",
      desc: "HTML, CSS, JavaScript (Learning and building interactive sites)."
    }
  ];

  const skillBars = [
    { name: "C++", icon: "fab fa-cuttlefish", percentage: 90 },
    { name: "DSA", icon: "fas fa-sitemap", percentage: 70 },
    { name: "HTML", icon: "fab fa-html5", percentage: 80 },
    { name: "CSS", icon: "fab fa-css3-alt", percentage: 70 },
    { name: "Database", icon: "fas fa-database", percentage: 70 },
    { name: "OOP", icon: "fas fa-cube", percentage: 65 }
  ];

  const additionalTags = [
    { icon: "fas fa-mobile-alt", text: "Responsive Design" },
    { icon: "fas fa-globe", text: "Communication" },
    { icon: "fas fa-lightbulb", text: "Problem Solving" },
    { icon: "fas fa-users", text: "Team Collaboration" }
  ];

  const handleScrollToHome = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <section id="skill" className="skills-section">
      <h2 className="section-title">My Skills</h2>
      <p className="section-intro">
        I am a passionate Computer Science student building a strong foundation in software development. 
        I am skilled in core programming concepts and am expanding my skills in modern web development.
      </p>

      {/* Categories Grid */}
      <div className="skills-categories-grid">
        {categories.map((cat, idx) => (
          <div key={idx} className="category-card glass">
            <div className="category-icon-wrapper">
              <i className={cat.icon}></i>
            </div>
            <h4>{cat.title}</h4>
            <p>{cat.desc}</p>
          </div>
        ))}
      </div>

      <div className="skills-interactive-container">
        {/* Progress Bars */}
        <div className="skills-bars-container glass">
          <h3>Core Competencies</h3>
          <div className="bars-grid">
            {skillBars.map((skill, idx) => (
              <div key={idx} className="skill-bar-item">
                <div className="skill-bar-info">
                  <span className="skill-bar-name">
                    <i className={skill.icon}></i> {skill.name}
                  </span>
                  <span className="skill-bar-percentage">{skill.percentage}%</span>
                </div>
                <div className="skill-bar-track">
                  <div 
                    className="skill-bar-fill" 
                    style={{ width: `${skill.percentage}%` }}
                    title={`${skill.name}: ${skill.percentage}%`}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Skills */}
        <div className="additional-skills-container glass">
          <h3>Professional Skills</h3>
          <p className="additional-intro">
            Beyond coding, I focus on building professional soft skills and architectural methodologies that make me a great team member.
          </p>
          <div className="skills-tags-list">
            {additionalTags.map((tag, idx) => (
              <div key={idx} className="skill-badge">
                <i className={tag.icon}></i>
                <span>{tag.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="back-btn-container">
        <a href="#home" onClick={handleScrollToHome} className="back-to-home">
          <i className="fas fa-arrow-left"></i> Back to Home
        </a>
      </div>
    </section>
  );
};

export default Skills;
