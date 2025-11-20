import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'citizen',
    captchaInput: ''
  });

  const [captchaCode, setCaptchaCode] = useState('');
  const navigate = useNavigate();

  // Generate random CAPTCHA
  const generateCaptcha = (length = 6) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let captcha = '';
    for (let i = 0; i < length; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captcha;
  };

  useEffect(() => {
    setCaptchaCode(generateCaptcha());
  }, []);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.captchaInput !== captchaCode) {
      alert('CAPTCHA incorrect! Please try again.');
      setCaptchaCode(generateCaptcha());
      setFormData({ ...formData, captchaInput: '' });
      return;
    }

    const loginJSON = {
      email: formData.email,
      password: formData.password,
      userType: formData.userType,
      captcha: formData.captchaInput
    };

    console.log('Login Data in JSON:', JSON.stringify(loginJSON));
    localStorage.setItem('loginData', JSON.stringify(loginJSON));
    alert('Login successful! Data stored in JSON.');
  };

  const handleRegisterClick = () => {
    navigate('/register');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Civic Pulse Hub</h2>
        <p className="subtitle">
          Report issues, track progress and get local authorities to act faster
        </p>

        <div className="user-type-tabs">
          <button 
            className={`tab ${formData.userType === 'citizen' ? 'active' : ''}`}
            onClick={() => setFormData({...formData, userType: 'citizen'})}
          >Citizen</button>
          <button 
            className={`tab ${formData.userType === 'officer' ? 'active' : ''}`}
            onClick={() => setFormData({...formData, userType: 'officer'})}
          >Officer</button>
          <button 
            className={`tab ${formData.userType === 'admin' ? 'active' : ''}`}
            onClick={() => setFormData({...formData, userType: 'admin'})}
          >Admin</button>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email or Mobile:</label>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email or mobile number"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="form-input"
            />
          </div>

          {/* CAPTCHA */}
          <div className="form-group captcha-group">
            <label>Enter CAPTCHA:</label>
            <div className="captcha-container">
              <span className="captcha-code">{captchaCode}</span>
              <button
                type="button"
                className="refresh-btn"
                onClick={() => {
                  setCaptchaCode(generateCaptcha());
                  setFormData({ ...formData, captchaInput: '' });
                }}
                title="Refresh CAPTCHA"
              >
                &#x21bb;
              </button>
              <input
                type="text"
                name="captchaInput"
                value={formData.captchaInput}
                onChange={handleChange}
                placeholder="Type CAPTCHA"
                required
                className="form-input"
              />
            </div>
            <small>Click refresh to generate new CAPTCHA</small>
          </div>

          <button type="submit" className="login-btn">Login</button>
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
