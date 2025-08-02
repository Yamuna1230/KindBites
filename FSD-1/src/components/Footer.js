import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerSection}>
          <h3>KIND BITES</h3>
          <p>Reducing food waste, fighting hunger. We connect donors to those in need.</p>
        </div>
        
        <div className={styles.footerSection}>
          <h3>Quick Links</h3>
          <ul className={styles.footerLinks}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/donations">Donations</Link></li>
            <li><Link to="/aboutus">About Us</Link></li>
            <li><Link to="/contactus">Contact</Link></li>
          </ul>
        </div>
        
        <div className={styles.footerSection}>
          <h3>Contact</h3>
          <p>Email: contact@kindbites.org</p>
          <p>Phone: (123) 456-7890</p>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        <p>© 2025 KindBites. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;