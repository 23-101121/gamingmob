import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import './global.css';
import bgImg from '../assets/login_bg.png';
import logoImg from '../assets/logo.png';
import emailIcon from '../assets/email_icon.png';
import lockIcon from '../assets/lock_icon.png';

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="login-wrapper">
      <img src={bgImg} className="login-bg" alt="" />
      
      <div className="login-container">
        <div className="login-header">
          <img src={logoImg} className="login-logo" alt="EEA HUB" />
          <h2 className="login-title">Welcome Back</h2>
          <p className="login-subtitle">Enter the gaming universe</p>
        </div>

        <div className="login-form">
          <div className="input-group">
            <img src={emailIcon} className="input-icon" alt="" />
            <input type="email" placeholder="Email" className="login-input" />
          </div>

          <div className="input-group">
            <img src={lockIcon} className="input-icon" alt="" />
            <input type="password" placeholder="Password" className="login-input" />
          </div>

          <button className="forgot-pw">Forgot Password?</button>

          <button className="login-submit-btn" onClick={() => navigate('/home')}>
            LOGIN
          </button>
        </div>

        <div className="social-divider">
          <span>or continue with</span>
        </div>

        <div className="social-group">
          <button className="social-btn">Google</button>
          <button className="social-btn">Apple</button>
          <button className="social-btn">Discord</button>
        </div>

        <p className="signup-prompt">
          Don't have an account? 
        </p>
      </div>
    </div>
  );
};

export default Login;