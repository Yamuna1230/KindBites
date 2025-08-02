import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './ProfileDropdown.css'; // We'll create this

const ProfileDropdown = () => {
  const { user, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleDropdown = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.profile-dropdown-container')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  return (
    <div className="profile-dropdown-container">
      <div 
        className="user-avatar"
        onClick={toggleDropdown}
      >
        {user.name?.charAt(0).toUpperCase() || 'U'}
      </div>
      
      {isOpen && (
        <div className="dropdown-menu">
          <div className="dropdown-item" onClick={() => navigate('/profile')}>
            Profile
          </div>
          <div className="dropdown-item" onClick={logout}>
            Logout
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;