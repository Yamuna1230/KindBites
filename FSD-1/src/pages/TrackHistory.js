import './TrackHistory.css';

const TrackHistory = () => {
  return (
    <div className="trackHistoryPage">
      <div className="historySection">
        <div className="historyContainer">
          <h2 className="historyTitle">Track Donation History</h2>
          <table className="historyTable">
            <thead>
              <tr>
                <th>Date</th>
                <th>Recipient</th>
                <th>Location</th>
                <th>Items Donated</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>15 April 2025</td>
                <td>Mary Smith</td>
                <td>Community Center</td>
                <td>Canned Goods, Rice</td>
                <td><span className="statusDelivered">Delivered</span></td>
              </tr>
              <tr>
                <td>20 March 2025</td>
                <td>John Doe</td>
                <td>Downtown Shelter</td>
                <td>Bread, Fruits</td>
                <td><span className="statusDelivered">Delivered</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TrackHistory;