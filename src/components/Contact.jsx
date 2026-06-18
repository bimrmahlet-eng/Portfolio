import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);

    const contactInfo = [
        {
            icon: 'fas fa-envelope',
            title: 'Email',
            content: 'mahletbimr@gmail.com',
            link: 'mailto:mahletbimr@gmail.com'
        },
        {
            icon: 'fas fa-phone',
            title: 'Phone',
            content: '+251 XXX XXX XXX',
            link: 'tel:+251XXXXXXXXX'
        },
        {
            icon: 'fas fa-map-marker-alt',
            title: 'Location',
            content: 'Gondar, Ethiopia',
            link: '#'
        }
    ];

    const socialLinks = [
        { icon: 'fab fa-linkedin', url: 'https://www.linkedin.com/in/mahlet-bimr-3a8825390/', label: 'LinkedIn' },
        { icon: 'fab fa-github', url: 'https://github.com/bimrmahlet-eng', label: 'GitHub' },
        { icon: 'fab fa-telegram', url: 'https://t.me/m_a_y_a_29', label: 'Telegram' },
        { icon: 'fab fa-instagram', url: 'https://www.instagram.com/mahi_b1621/', label: 'Instagram' }
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // For now, just show success message
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });

        setTimeout(() => {
            setSubmitted(false);
        }, 3000);
    };

    const handleScrollToHome = (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <section id="contact" className="contact-section">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-intro">
                I'm always open to new opportunities, collaborations, and interesting projects.
                Feel free to reach out and let's create something amazing together!
            </p>

            <div className="contact-grid">
                {/* Contact Form */}
                <div className="contact-form-container glass">
                    <h3><i className="fas fa-paper-plane"></i> Send Me a Message</h3>

                    {submitted && (
                        <div className="success-message">
                            <i className="fas fa-check-circle"></i> Thank you! I'll get back to you soon.
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="contact-form">
                        <div className="form-group">
                            <label>
                                <i className="fas fa-user"></i> Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="Your full name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>
                                <i className="fas fa-envelope"></i> Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="your.email@example.com"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>
                                <i className="fas fa-heading"></i> Subject
                            </label>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleInputChange}
                                placeholder="What's this about?"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>
                                <i className="fas fa-comments"></i> Message
                            </label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleInputChange}
                                placeholder="Your message here..."
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className="submit-btn">
                            <i className="fas fa-send"></i> Send Message
                        </button>
                    </form>
                </div>

                {/* Contact Info & Social */}
                <div className="contact-info-container">
                    {/* Contact Details */}
                    <div className="contact-info-box glass">
                        <h3><i className="fas fa-info-circle"></i> Contact Details</h3>

                        <div className="contact-details">
                            {contactInfo.map((item, idx) => (
                                <a key={idx} href={item.link} className="contact-item" title={item.title}>
                                    <div className="contact-icon">
                                        <i className={item.icon}></i>
                                    </div>
                                    <div className="contact-item-content">
                                        <h4>{item.title}</h4>
                                        <p>{item.content}</p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="social-box glass">
                        <h3><i className="fas fa-share-alt"></i> Connect With Me</h3>
                        <div className="social-links">
                            {socialLinks.map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link-btn"
                                    title={social.label}
                                >
                                    <i className={social.icon}></i>
                                </a>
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

export default Contact;
