import React from 'react';
import styles from './ServiceCard.module.css';

const ServiceCard = ({ title, description, icon }) => {
  return (
    <div className={styles.serviceCard}>
      <div className={styles.icon}>{icon}</div>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
    </div>
  );
};

export default ServiceCard;