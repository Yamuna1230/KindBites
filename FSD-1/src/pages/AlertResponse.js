import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './AlertResponse.css';

const AlertResponse = () => {
  const { state } = useLocation(); // contains title, location, items from alert
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const deliveryData = {
      item: state?.items,
      status: "PENDING",
      donorName: name,
      donorContact: contact,
      recipientLocation: state?.location
    };

    try {
      const res = await fetch('http://localhost:9091/api/deliveries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(deliveryData),
      });

      if (res.ok) {
        alert(`Thank you, ${name}, your delivery is being processed.`);
        navigate('/track-history'); // or any page you want
      } else {
        alert('Failed to create delivery.');
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred while creating the delivery.');
    }
  };

  return (
    <div className="alert-response-container">
      <h2>Fulfill Alert: {state?.title}</h2>
      <p><strong>Location:</strong> {state?.location}</p>
      <p><strong>Items Needed:</strong> {state?.items}</p>
      <form onSubmit={handleSubmit} className="alert-response-form">
        <label>
          Your Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label>
          Contact Info:
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
          />
        </label>
        <button type="submit">Submit Delivery</button>
      </form>
    </div>
  );
};

export default AlertResponse;
