import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import styles from './Profile.module.css';

const Profile = () => {
  const { user } = useContext(AuthContext);
  console.log('User in profile:', user); // Debug log

  if (!user) return <div>Please login to view profile</div>;

  return (
    <div className={styles.profileContainer}>
      <div className="container mt-5">
        <h2>My Profile</h2>
        <div className="card">
          <div className="card-body">
            <div className="mb-3">
              <strong>Name:</strong> {user.name}
            </div>
            <div className="mb-3">
              <strong>Email:</strong> {user.email}
            </div>
            {user.phone && (
              <div className="mb-3">
                <strong>Phone:</strong> {user.phone}
              </div>
            )}
            {user.address && (
              <div className="mb-3">
                <strong>Address:</strong> {user.address}
              </div>
            )}
            {user.gender && (
              <div className="mb-3">
                <strong>Gender:</strong> {user.gender}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
