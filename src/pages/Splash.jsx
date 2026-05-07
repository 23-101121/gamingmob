import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Splash.css';
import './global.css'
import bgImg from '../assets/bg_image.png'; 
import characterImg from '../assets/character.png';
import logoImg from '../assets/logo.png';

const Splash = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 5));
    }, 100);

    const timeout = setTimeout(() => navigate('/onboarding'), 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [navigate]);

  return (
    <div className="splash-wrapper">
      <img src={bgImg} className="splash-bg" alt="" />

      <div className="splash-header">
        <img src={logoImg} className="splash-logo" alt="Logo" />
        <h1 className="splash-title">EEA HUB</h1>
        <p className="splash-tagline">ENTER. EXPERIENCE. ELEVATE.</p>
        <p className="splash-desc">YOUR ULTIMATE GAMING &<br/>ENTERTAINMENT DESTINATION</p>
      </div>

      <img src={characterImg} className="splash-character" alt="Character" />

      <div className="splash-footer">
        <div className="loading-bars">
          {[...Array(5)].map((_, i) => (
            <div key={i} className={`bar ${progress > (i * 20) ? 'active' : ''}`} />
          ))}
        </div>
        <span className="loading-text">LOADING</span>
      </div>
    </div>
  );
};

export default Splash;