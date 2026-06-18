import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [profIndex, setProfIndex] = useState(0);
  const [profFade, setProfFade] = useState(true);

  const fullText = "HELLO ...";
  const professions = [
    'Future Full-stack Developer',
    'Future Programmer',
    'Problem Solver',
    'Creative Thinker'
  ];

  // Typing effect for "HELLO ..."
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 120);

    return () => clearInterval(interval);
  }, []);

  // Professions rotator with fade transitions
  useEffect(() => {
    const changeInterval = setInterval(() => {
      setProfFade(false); // start fade out
      setTimeout(() => {
        setProfIndex((prevIndex) => (prevIndex + 1) % professions.length);
        setProfFade(true); // fade back in
      }, 500);
    }, 3000);

    return () => clearInterval(changeInterval);
  }, []);

  const handleScrollTo = (id) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="intro-text">
            <h1 className="typing-header">
              {typedText}
              <span className="blinking-cursor">|</span>
            </h1>
            <h2>I'm <span className="text-gradient">Mahlet Bimr</span></h2>
            <h3 className="profession-title">
              a passionate <b className={`profession ${profFade ? 'fade-in' : 'fade-out'}`}>{professions[profIndex]}</b>
            </h3>
          </div>

          <div className="description">
            <p>My goal is to create user-friendly, beautiful web experiences.</p>
            <p>I enjoy coding simple, elegant, and responsive websites.</p>
            <p>I love turning ideas into functional and visually appealing digital solutions.</p>
          </div>

          <div className="cta-buttons">
            <button onClick={() => handleScrollTo('about')} className="btn btn-primary">
              Learn More <i className="fas fa-arrow-right"></i>
            </button>
            <button onClick={() => handleScrollTo('projects')} className="btn btn-secondary">
              View Projects
            </button>
            <button onClick={() => handleScrollTo('contact')} className="btn btn-secondary contact-cta">
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
