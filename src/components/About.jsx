import React from 'react';
import './About.css';

const About = () => {
  const socialLinks = [
    { href: "https://www.linkedin.com/in/mahlet-bimr-3a8825390/", icon: "fab fa-linkedin", label: "LinkedIn" },
    { href: "https://t.me/m_a_y_a_29", icon: "fab fa-telegram", label: "Telegram" },
    { href: "https://www.instagram.com/mahi_b1621/", icon: "fab fa-instagram", label: "Instagram" }
  ];

  const hobbies = [
    { icon: "fas fa-book", text: "Reading fiction books" },
    { icon: "fas fa-gamepad", text: "Participating in coding challenges" },
    { icon: "fas fa-users", text: "Collaborating on projects" },
    { icon: "fas fa-music", text: "Listening to music while brainstorming" },
    { icon: "fas fa-dumbbell", text: "Doing physical exercise" },
    { icon: "fas fa-film", text: "Watching movies" }
  ];

  const goals = [
    { icon: "fas fa-laptop-code", title: "Full-Stack Dev", desc: "Mastering frontend & backend technologies" },
    { icon: "fas fa-mobile-alt", title: "Mobile Apps", desc: "Exploring React Native and Android systems" },
    { icon: "fas fa-cloud", title: "Cloud Systems", desc: "Learning AWS, cloud deployment & databases" },
    { icon: "fas fa-hands-helping", title: "Community Contribution", desc: "Collaborating with local and global developer groups" }
  ];

  const handleScrollToHome = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <section id="about" className="about-section">
      <h2 className="section-title">About Me</h2>
      <p className="section-intro">Get to know my academic background, personal interests, and future ambitions.</p>

      <div className="about-grid">
        {/* Left Side: Profile Card */}
        <div className="about-profile-card glass">
          <div className="about-profile-img-container">
            <img src="/mm.jpg" alt="Mahlet Bimr" className="about-profile-img" />
          </div>
          <div className="about-profile-info">
            <h3>Mahlet Bimr</h3>
            <p className="profile-subtitle">Computer Science Student</p>
            <p className="profile-uni">@ University of Gondar</p>

            <div className="about-socials">
              {socialLinks.map((link, idx) => (
                <a key={idx} href={link.href} target="_blank" rel="noopener noreferrer" className="social-icon-btn" title={link.label}>
                  <i className={link.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Bio & Details */}
        <div className="about-details">
          <div className="about-bio glass">
            <h3>Who I Am</h3>
            <p>
              Hi! I'm <strong>Mahlet Bimr</strong>, a passionate Computer Science student who loves learning and creating with technology.
            </p>
            <p>
              I am currently focused on building interactive, user-friendly frontend web projects. I enjoy turning complex coding challenges into clean, elegant, and functional designs.
            </p>
          </div>

          <div className="about-hobbies glass">
            <h3><i className="fas fa-star text-gradient"></i> Interests & Hobbies</h3>
            <div className="hobbies-grid">
              {hobbies.map((hobby, idx) => (
                <div key={idx} className="hobby-item">
                  <i className={hobby.icon}></i>
                  <span>{hobby.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-goals glass">
            <h3><i className="fas fa-rocket text-gradient"></i> Future Goals</h3>
            <div className="goals-grid-layout">
              {goals.map((goal, idx) => (
                <div key={idx} className="goal-card">
                  <div className="goal-card-header">
                    <i className={goal.icon}></i>
                    <h4>{goal.title}</h4>
                  </div>
                  <p>{goal.desc}</p>
                </div>
              ))}
            </div>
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

export default About;
