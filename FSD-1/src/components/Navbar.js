import { Link, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Define navigation items
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Donations', path: '/donations' },
    { name: 'Find Recipients', path: '/findrecipients' },
    { name: 'Track History', path: '/trackhistory' },
    { name: 'Alerts', path: '/alerts' },
    { name: 'About Us', path: '/aboutus' },
    { name: 'Contact Us', path: '/contactus' }
  ];

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark sticky-top ${styles.navbar}`}>
      <div className="container-fluid">
        <Link className={`navbar-brand text-white fw-bold fs-4 ${styles.brand}`} to="/">
          KIND BITES
        </Link>

        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-3">
            {navItems.map((item) => (
              <li className="nav-item" key={item.name}>
                <Link
                  className={`nav-link ${styles.navLink}`}
                  to={item.path}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="ms-auto d-flex align-items-center gap-3">
            {/* Search bar - only show when user is logged in */}
            {user && (
              <form className="d-flex" role="search">
                <input
                  className={`form-control form-control-sm rounded-pill ${styles.searchInput}`}
                  type="search"
                  placeholder="Search..."
                  aria-label="Search"
                />
              </form>
            )}

            {user ? (
              <div className="dropdown">
                <button
                  className={`btn btn-light btn-sm rounded-circle ${styles.avatar}`}
                  type="button"
                  id="userDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  aria-label="User menu"
                >
                  {user.name?.charAt(0)?.toUpperCase() || 'U'}
                </button>
                <ul 
                  className="dropdown-menu dropdown-menu-end"
                  aria-labelledby="userDropdown"
                >
                  <li>
                    <Link className="dropdown-item d-flex align-items-center gap-2" to="/profile">
                      <i className="bi bi-person"></i> Profile
                    </Link>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <button 
                      className="dropdown-item d-flex align-items-center gap-2 text-danger" 
                      onClick={handleLogout}
                    >
                      <i className="bi bi-box-arrow-right"></i> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <Link 
                to="/login" 
                className={`btn btn-light btn-sm ${styles.loginBtn}`}
                aria-label="Login"
              >
                <i className="bi bi-person me-1"></i> My Bites
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;