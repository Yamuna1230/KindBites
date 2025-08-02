import { useNavigate } from 'react-router-dom';
import './Alerts.css';

const Alerts = () => {
  const navigate = useNavigate();

  const handleRespond = (alert) => {
    navigate('/alert-response', { state: alert });
  };

  return (
    <div className="alertsPage">
      <div className="alertsSection">
        <h2 className="sectionTitle">Food Donation Alerts</h2>
        <p className="sectionText">Stay updated with urgent food donation requests in your area.</p>
        
        <div className="alertCard alert-urgent">
          <h4 className="alertTitle">Urgent: Bakery Items Needed</h4>
          <p><strong>Location:</strong> Guntur</p>
          <p><strong>Deadline:</strong> Today, 5 PM</p>
          <p><strong>Items Needed:</strong> Bread, Pastries, Cakes</p>
          <button
            className="btn btn-danger mt-2"
            onClick={() =>
              handleRespond({
                title: 'Urgent: Bakery Items Needed',
                location: 'Guntur',
                items: 'Bread, Pastries, Cakes',
              })
            }
          >
            Respond to Alert
          </button>
        </div>

        <div className="alertCard alert-daily">
          <h4 className="alertTitle">Daily Meal Support</h4>
          <p><strong>Location:</strong> Vijayawada</p>
          <p><strong>Ongoing:</strong> Every day until Friday</p>
          <p><strong>Items Needed:</strong> Rice, Dal, Vegetables</p>
          <button
            className="btn btn-primary mt-2"
            onClick={() =>
              handleRespond({
                title: 'Daily Meal Support',
                location: 'Vijayawada',
                items: 'Rice, Dal, Vegetables',
              })
            }
          >
            Respond to Alert
          </button>
        </div>
      </div>
    </div>
  );
};

export default Alerts;