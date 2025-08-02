import React, { useState } from 'react';
import styles from './Donations.module.css';

const Donations = () => {
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const donationData = { donorName, donorEmail, description };

    try {
      const response = await fetch('http://localhost:9091/api/donations', {
  method: 'POST', // 🔴 must be POST
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ donorName, donorEmail, description }),
});


      if (!response.ok) {
        throw new Error('Failed to submit donation');
      }

      const result = await response.text(); // or response.json() if backend returns JSON
      setMessage(result);

      // Clear form
      setDonorName('');
      setDonorEmail('');
      setDescription('');
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className={styles.donationsPage}>
      <section className={styles.donationSection}>
        <div className={styles.donationContent}>
          <h2 className={styles.sectionTitle}>Make a Donation</h2>
          <p className={styles.sectionText}>
            Your generosity helps reduce food waste and hunger. Fill out the form below to donate food and bring hope to someone in need.
          </p>

          {message && <p className={styles.message}>{message}</p>}

          <form className={styles.donationForm} onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              required
            />
            <textarea
              placeholder="Description of Food Donation"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
            <button type="submit">Submit Donation</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Donations;