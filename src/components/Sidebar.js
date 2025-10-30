import React, { useState, useEffect } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo, navigation } from '../data/portfolioData';
import './Sidebar.css';

const Sidebar = () => {
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navigation.map(nav => nav.href);
      const current = sections.find(section => {
        const element = document.querySelector(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(href);
    }
  };

  return (
    <aside className="sidebar">
      <div className="profile">
        <div className="profile-img">{personalInfo.initials}</div>
        <h2>{personalInfo.name}</h2>
        <p>{personalInfo.title}</p>
      </div>

      <nav>
        <ul className="nav-menu">
          {navigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={activeSection === item.href ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="social-links">
        <a href={`mailto:${personalInfo.email}`} aria-label="Email">
          <FaEnvelope />
        </a>
        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedin />
        </a>
      </div>

      <p className="copyright">© 2025 {personalInfo.name}</p>
    </aside>
  );
};

export default Sidebar;
