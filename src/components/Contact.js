import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import './Contact.css';

const Contact = () => {
  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: 'Email',
      value: personalInfo.email,
      link: `mailto:${personalInfo.email}`,
    },
    {
      icon: <FaPhone />,
      title: 'Phone',
      value: personalInfo.phone,
      link: `tel:${personalInfo.phone}`,
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Location',
      value: personalInfo.location,
      link: null,
    },
  ];

  return (
    <section id="contact" className="contact">
      <div className="section-content">
        <h2 className="section-title">GET IN TOUCH</h2>
        <div className="title-line"></div>

        <div className="contact-grid">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              className="contact-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="contact-icon">{info.icon}</div>
              <h3>{info.title}</h3>
              {info.link ? (
                <a href={info.link}>{info.value}</a>
              ) : (
                <p>{info.value}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
