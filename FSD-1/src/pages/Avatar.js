import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Avatar = () => {
  const { user } = useContext(AuthContext);

  // If no user is logged in, don't show anything
  if (!user) return null;

  // Get the first letter of name or email
  const getInitial = () => {
    if (user?.name) return user.name.charAt(0).toUpperCase();
    if (user?.email) return user.email.charAt(0).toUpperCase();
    return 'U'; // Default if no name/email
  };

  return (
    <div className="avatar">
      {getInitial()}
    </div>
  );
};

export default Avatar;