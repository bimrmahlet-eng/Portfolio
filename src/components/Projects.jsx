import React, { useState } from 'react';
import './Projects.css';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'cpp', label: 'Programming Concepts' },
    { id: 'Data Structure and Algorithm', label: 'DSA' },
    { id: 'future', label: 'Future Projects' }
  ];

  const projectsData = [
    {
      id: 1,
      title: "Car Rental System",
      status: "Completed",
      image: "/arl.jpeg",
      desc: "Developed a Car Rental Management System using C++ that implements efficient data structures like hash tables for quick car searches and priority queues for managing rental schedules.",
      tech: ["C++", "Data Structure", "Algorithm"],
      category: "Data Structure and Algorithm",
      codeUrl: "https://github.com/bimrmahlet-eng/algorithm"
    },
    {
      id: 2,
      title: "Movie Rental System",
      status: "Completed",
      image: "/mv.jpeg",
      desc: "A console-based movie rental management system built in C++ with features for movie catalog management, customer accounts, rental transactions, and revenue reporting.",
      tech: ["C++", "File Handling", "OOP", "Data Structures"],
      category: "cpp",
      codeUrl: "https://github.com/bimrmahlet-eng/c-"
    },
    {
      id: 3,
      title: "Library Management System",
      status: "Completed",
      image: "/lib.jpeg",
      desc: "An object-oriented library management system with book inventory, member management, borrowing/returning functionality, and fine calculation using C++ principles.",
      tech: ["C++", "OOP", "Inheritance", "Polymorphism"],
      category: "cpp",
      codeUrl: "https://github.com/bimrmahlet-eng/java"
    },
    {
      id: 4,
      title: "Hospital Management System",
      status: "Planned",
      image: "/hspt.jpeg",
      desc: "A comprehensive healthcare management system for patient records, appointment scheduling, billing, and inventory management with secure data handling and reporting features.",
      tech: ["React", "Node.js", "MongoDB", "API Integration"],
      category: "future",
      codeUrl: "#"
    },
    {
      id: 5,
      title: "E-commerce Marketplace",
      status: "Planned",
      image: "/mrkt.jpeg",
      desc: "A full-featured e-commerce platform with product listings, shopping cart, payment integration, and user authentication. Includes admin dashboard for inventory management.",
      tech: ["React", "Node.js", "MongoDB", "API Integration"],
      category: "future",
      codeUrl: "#"
    },
    {
      id: 6,
      title: "Mobile Game App",
      status: "Planned",
      image: "/gm.jpeg",
      desc: "An engaging mobile game application with intuitive UI, smooth gameplay mechanics, and social features. Focus on performance optimization and cross-platform compatibility.",
      tech: ["React Native", "Unity", "Firebase", "Game Design"],
      category: "future",
      codeUrl: "#"
    }
  ];

  const filteredProjects = activeCategory === 'all'
    ? projectsData
    : projectsData.filter(project => project.category === activeCategory);

  const handleScrollToHome = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">My Projects</h2>
      <p className="section-intro">
        Here's a collection of projects I've worked on, ranging from core academic assignments to personal passion systems. 
        Each represents my coding journey and commitment to building quality software.
      </p>

      {/* Categories Tabs */}
      <div className="project-tabs glass">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid-container">
        {filteredProjects.map(project => (
          <div key={project.id} className="project-card glass fade-in-card">
            <div className="project-image-box">
              <img src={project.image} alt={project.title} className="project-img" />
              <span className={`status-badge ${project.status.toLowerCase()}`}>
                {project.status}
              </span>
            </div>
            
            <div className="project-card-content">
              <h3>
                {project.category === 'Data Structure and Algorithm' && <i className="fas fa-sitemap icon-accent"></i>}
                {project.category === 'cpp' && <i className="fas fa-code icon-accent"></i>}
                {project.category === 'future' && <i className="fas fa-lightbulb icon-accent"></i>}
                {project.title}
              </h3>
              <p className="project-desc">{project.desc}</p>
              
              <div className="project-tech-tags">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="tech-badge">{t}</span>
                ))}
              </div>
              
              <div className="project-card-links">
                {project.status === 'Completed' ? (
                  <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="btn-project-link">
                    <i className="fab fa-github"></i> View Code
                  </a>
                ) : (
                  <span className="btn-project-link disabled">
                    <i className="fas fa-hourglass-half"></i> In Development
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="back-btn-container">
        <a href="#home" onClick={handleScrollToHome} className="back-to-home">
          <i className="fas fa-arrow-left"></i> Back to Home
        </a>
      </div>
    </section>
  );
};

export default Projects;
