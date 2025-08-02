import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.homePage}>
  {/* Background Video */}
  <video autoPlay loop muted className={styles.backgroundVideo}>
    <source src="/videos/7782528-hd_1920_1080_30fps.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Welcome to KindBites</h1>
          <p className={styles.heroSubtitle}>
            Together, we fight food waste and hunger. Join us in making a difference.
          </p>
          <Link to="/donations" className={styles.btnDonate}>
            Donate Food Now
          </Link>
        </div>
      </section>

      {/* Mission Section */}
      <section className={styles.missionSection}>
        <div className={styles.container}>
          <div className={styles.missionContent}>
            <h2 className={styles.sectionTitle}>Our Mission</h2>
            <p className={styles.sectionText}>
              Reducing food waste, fighting hunger. We connect donors to those in need through smart, sustainable solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.footerSection}>
            <h3>KIND BITES</h3>
            <p>Reducing food waste, fighting hunger. We connect donors to those in need through smart, sustainable solutions.</p>
          </div>

          <div className={styles.footerSection}>
            <h3>Quick Links</h3>
            <ul className={styles.footerLinks}>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/donations">Donations</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h3>Contact</h3>
            <p>Email: abhigna@kindbites.org</p>
            <p>Phone: 9032025629</p>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; 2025 KindBites. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;