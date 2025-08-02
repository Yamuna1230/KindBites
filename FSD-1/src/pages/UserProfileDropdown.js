import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './UserProfileDropdown.css'; // optional styling

const UserProfileDropdown = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate('/login');
  };

  if (!user) return null;

  // Get first letter of the first name only
  const firstInitial = user.name?.split(' ')[0]?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="profile-container">
      <div className="avatar" onClick={() => setShowDropdown(!showDropdown)}>
        {firstInitial}
      </div>

      {showDropdown && (
        <div className="dropdown">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Address:</strong> {user.address}</p>
          <p><strong>Donations Made:</strong> {user.donations?.length || 0}</p>
          <button onClick={() => navigate('/edit-profile')}>Edit Profile</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
};

export default UserProfileDropdown;
