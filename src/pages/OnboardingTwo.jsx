import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Onboarding.css';
import bgImg from '../assets/onboarding_bg.png'; 
import ticketImg from '../assets/ticket_qr.png'; 

const OnboardingTwo = () => {
  const navigate = useNavigate();

  return (
    <div className="onboarding-wrapper">
      <img src={bgImg} className="ob-bg" alt="" />

      {/* Hero Section - QR Ticket */}
      <div className="ob-hero">
        <div className="ticket-container">
          <img src={ticketImg} className="ob-ticket" alt="VIP Access Ticket" />
          {/* Optional: Add a CSS glow effect behind the ticket */}
          <div className="ticket-glow"></div>
        </div>
      </div>

      {/* Content Section */}
      <div className="ob-content">
        <h1 className="ob-title">Book Tickets</h1>
        <p className="ob-description">
          Secure your spot with instant digital tickets and exclusive perks
        </p>
      </div>

      {/* Navigation Footer */}
      <div className="ob-footer">
        <button className="skip-btn" onClick={() => navigate('/login')}>Skip</button>
        
        <div className="pagination">
          <div className="dot"></div>
          <div className="dot active-dash"></div> {/* Middle dot active */}
          <div className="dot"></div>
        </div>

        <button className="next-circle-btn" onClick={() => navigate('/onboardingthree')}>
          <div className="arrow-icon">→</div>
          <svg className="progress-ring">
            {/* Increase dashoffset to show 66% progress */}
            <circle cx="25" cy="25" r="23" style={{ strokeDashoffset: '50' }} />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default OnboardingTwo;