import React from 'react';
import './FindRecipients.css';
import Footer from '../components/Footer';
const recipients = [
  { id: 1, name: 'Abhi', location: '16.0720, 80.5505', needs: 'Fruits, Vegetables' },
  { id: 2, name: 'Yamuna', location: '16.0705, 80.5480', needs: 'Rice, Curry' },
  { id: 3, name: 'Ravi', location: '16.0690, 80.5515', needs: 'Bread, Milk' },
  { id: 4, name: 'Sita', location: '16.0735, 80.5522', needs: 'Clothes, Rice' },
];

const FindRecipients = () => {
  return (
    <div className="recipientsPage">
      <div className="recipientSection">
        <div className="recipientContent">
          <h2 className="sectionTitle">Find Recipients Near You</h2>
          <p className="sectionText">
            Below are the recipients in need near your area. You can reach out or deliver donations as per their needs.
          </p>
          {recipients.map((recipient) => (
            <div key={recipient.id} className="recipientCard">
              <div className="recipientName">{recipient.name}</div>
              <div className="recipientDetail"><strong>Location:</strong> {recipient.location}</div>
              <div className="recipientDetail"><strong>Needs:</strong> {recipient.needs}</div>
            </div>
          ))}
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default FindRecipients;
