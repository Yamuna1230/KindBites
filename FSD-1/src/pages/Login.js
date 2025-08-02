import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import ReCAPTCHA from 'react-google-recaptcha';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captchaValue, setCaptchaValue] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!captchaValue) {
      setError('Please complete the CAPTCHA.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:9091/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Invalid credentials');
      }

      const data = await response.json();
      const user = data.user;

      const transformedUser = {
        id: user.id,
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        gender: user.gender || '',
        donations: user.donations || []
      };

      login(transformedUser);
      navigate('/donations');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="loginPage">
      <div className="loginSection">
        <h3 className="sectionTitle">Login to KindBites</h3>
        {error && <div className="errorAlert">{error}</div>}

        <form onSubmit={handleLogin} className="loginForm">
          <div className="inputGroup">
            <label>Email address</label>
            <input
              type="email"
              className="inputField"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>
          <div className="inputGroup">
            <label>Password</label>
            <input
              type="password"
              className="inputField"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>

          {/* Google reCAPTCHA */}
          <div className="captchaContainer">
            <ReCAPTCHA
              sitekey="6LcJWzYrAAAAALoFcL3LpidnXl2dWxC0xvaRI7hh" // ← replace with your actual site key
              onChange={(value) => setCaptchaValue(value)}
            />
          </div>

          <button type="submit" className="submitButton" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="registerText">
          Not registered?{' '}
          <Link to="/register" className="registerLink">
            Click here to register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
