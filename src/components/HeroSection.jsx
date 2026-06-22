import React from 'react';
import styles from './HeroSection.module.css';

const HeroSection = () => {
  return (
    <section className={styles.hero}>
      <h1>Advancing Research with C. elegans Screening</h1>
      <p>Precision Phenotyping & Drug Discovery Solutions.</p>
      <button className={styles.ctaButton}>Explore Services</button>
    </section>
  );
};

export default HeroSection;