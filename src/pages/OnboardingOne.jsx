import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Onboarding.css';
import bgImg from '../assets/onboarding_bg.png';
import characterImg from '../assets/character_full.png';
import labelLeft from '../assets/event_live_label.png';
import labelRight from '../assets/gaming_festival_label.png';

const OnboardingOne = () => {
  const navigate = useNavigate();

  return (
    <div className="onboarding-wrapper">
      <img src={bgImg} className="ob-bg" alt="" />

      <div className="ob-hero">
        <img src={labelLeft} className="floating-label left" alt="Event Live" />
        <img src={labelRight} className="floating-label right" alt="Gaming Festival" />
        <img src={characterImg} className="ob-character" alt="Hero" />
      </div>

      <div className="ob-content">
        <h1 className="ob-title">Discover Events</h1>
        <p className="ob-description">
          Explore the latest gaming tournaments and esports events in your city
        </p>
      </div>

      <div className="ob-footer">
        <button className="skip-btn" onClick={() => navigate('/login')}>Skip</button>
        
        <div className="pagination">
          <div className="dot active-dash"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>

        <button className="next-circle-btn" onClick={() => navigate('/onboardingtwo')}>
          <div className="arrow-icon">→</div>
          <svg className="progress-ring">
            <circle cx="25" cy="25" r="23" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default OnboardingOne;