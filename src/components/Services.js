import React from 'react';
import { motion } from 'framer-motion';
import { services } from '../data/portfolioData';
import './Services.css';

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="section-content">
        <h2 className="section-title">WHAT I DO?</h2>
        <div className="title-line"></div>

        <div className="service-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
