import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.copyright}>2026 C. Elegans BioSolutions. All rights reserved.</div>
      <ul className={styles.quickLinks}>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Terms of Service</a></li>
      </ul>
      <div className={styles.socialMedia}>
        <a href="#" className={styles.socialLink}>LinkedIn</a>
        <a href="#" className={styles.socialLink}>Twitter</a>
      </div>
    </footer>
  );
};

export default Footer;