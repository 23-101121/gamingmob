import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RateAppPage.css';
import './global.css';

import backIcon from '../assets/icon_back.png';
import mainStarIcon from '../assets/star_icon.png'; 
import starFilled from '../assets/icon_star_filled.png'; 
import starOutline from '../assets/icon_star_outline.png'; 
import successIcon from '../assets/icon_success.png'; 

const RateAppPage = () => {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  const handleRate = (index) => {
    setRating(index);
  };

  const handleSubmit = () => {
    setShowPopup(true);
    setTimeout(() => {
      setShowPopup(false);
      navigate('/profile'); 
    }, 2500);
  };

  return (
    <div className="rate-screen fade-in">
      <header className="rate-header">
        <button className="back-btn-circle" onClick={() => navigate(-1)}>
          <img src={backIcon} alt="back" />
        </button>
        <h1>Rate the App</h1>
      </header>

      <main className="rate-content">
        <div className="star-display-container">
          <div className="glow-bg"></div>
          <div className="main-star-circle">
            <img src={mainStarIcon} alt="Rating" className="big-star-img" />
          </div>
        </div>

        <div className="rate-text-section">
          <h2>Enjoying the App?</h2>
          <p>Your feedback helps us improve your experience</p>
        </div>

        <div className="stars-row">
          {[1, 2, 3, 4, 5].map((index) => (
            <button
              key={index}
              className="star-btn"
              onClick={() => handleRate(index)}
              onMouseEnter={() => setHover(index)}
              onMouseLeave={() => setHover(0)}
            >
              <img 
                src={(hover || rating) >= index ? starFilled : starOutline} 
                alt={`star ${index}`} 
                className={`star-png ${(hover || rating) >= index ? 'active' : ''}`}
              />
            </button>
          ))}
        </div>

        {rating > 0 && (
          <button className="submit-rate-btn" onClick={handleSubmit}>
            SUBMIT FEEDBACK
          </button>
        )}
      </main>

      {showPopup && (
        <div className="popup-overlay">
          <div className="success-popup scale-in">
            <div className="success-icon-circle">
               <img src={successIcon} alt="Success" />
            </div>
            <h3>Thank You!</h3>
            <p>Your feedback has been submitted successfully.</p>
           
          </div>
        </div>
      )}
    </div>
  );
};

export default RateAppPage;