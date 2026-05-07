import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Onboarding.css';
import bgImgThree from '../assets/onboarding_bg_3.png'; 

const OnboardingThree = () => {
  const navigate = useNavigate();

  return (
    <div className="onboarding-wrapper">
      {/* Background Image Specific to Screen 3 */}
      <img src={bgImgThree} className="ob-bg" alt="" />

      {/* Hero Section - Community Globe */}
      <div className="ob-hero community-hero">
        
      </div>

      {/* Content Section */}
      <div className="ob-content">
        <h1 className="ob-title">Join Community</h1>
        <p className="ob-description">
          Connect with gamers worldwide and be part of epic experiences
        </p>
      </div>

      {/* Navigation Footer - Skip Removed */}
      <div className="ob-footer last-page-footer">
        {/* Empty div to keep the flexbox spacing if needed, or just center the rest */}
        <div className="spacer"></div>
        
        <div className="pagination">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot active-dash"></div> {/* Last dot active */}
        </div>

        <button className="next-circle-btn" onClick={() => navigate('/login')}>
          <div className="arrow-icon">→</div>
          <svg className="progress-ring">
            {/* Full 100% progress stroke */}
            <circle cx="25" cy="25" r="23" style={{ strokeDashoffset: '0' }} />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default OnboardingThree;