import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'citizen'
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
    // Handle login logic here
  };

  const handleRegisterClick = () => {
    navigate('/register');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Civic Pulse Hub</h2>
        <p className="subtitle">Report issues, track progress and get local authorities to act faster</p>
        
        <div className="user-type-tabs">
          <button 
            className={`tab ${formData.userType === 'citizen' ? 'active' : ''}`}
            onClick={() => setFormData({...formData, userType: 'citizen'})}
          >
            Citizen
          </button>
          <button 
            className={`tab ${formData.userType === 'officer' ? 'active' : ''}`}
            onClick={() => setFormData({...formData, userType: 'officer'})}
          >
            Officer
          </button>
          <button 
            className={`tab ${formData.userType === 'admin' ? 'active' : ''}`}
            onClick={() => setFormData({...formData, userType: 'admin'})}
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email or Mobile:</label>
            <input
              type="text"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email or mobile number"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="form-input"
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? 
            <span className="register-link" onClick={handleRegisterClick}>
              Register a new account
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;