import React from 'react';
import { personalInfo } from '../data/portfolioData';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>© 2025 {personalInfo.name}. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
