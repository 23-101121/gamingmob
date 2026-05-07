import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../pages/global.css'; 
import './EventDetails.css';

// Header & Hero Assets
import eventHeaderImg from '../assets/featured_box.png';
import notificationIcon from '../assets/notification_icon.png';
import avatarImg from '../assets/user_avatar.png';
import mapImg from '../assets/location_map.png';

// PNG Stat Icons
import attendeesIcon from '../assets/stat_attendees.png';
import gamesIcon from '../assets/stat_games.png';
import speakersIcon from '../assets/stat_speakers.png';
import prizeIcon from '../assets/stat_prize.png';

// Highlight Thumbnails
import esportsThumb from '../assets/highlight_esports.png';
import expoThumb from '../assets/highlight_expo.png';
import liveThumb from '../assets/highlight_live.png';
import creatorThumb from '../assets/highlight_creator.png';

const EventDetails = () => {
  const navigate = useNavigate();

  const stats = [
    { label: 'Attendees', value: '100K+', icon: attendeesIcon },
    { label: 'Games', value: '20+', icon: gamesIcon },
    { label: 'Speakers', value: '50+', icon: speakersIcon },
    { label: 'Prize Pool', value: '$100K', icon: prizeIcon },
  ];

  return (
    <div className="event-page fade-in">
      {/* --- TOP HEADER --- */}
      <header className="event-header-nav">
        <div className="header-left">
          <img src={avatarImg} className="profile-avatar" alt="User" />
          <div className="welcome-text">
            <span>Explore Events,</span>
            <h2>Gamer!</h2>
            <p className="sub-text">Events curated just for you.</p>
          </div>
        </div>
        <div className="header-right">
          <div className="notif-circle" onClick={() => navigate('/notifications')}>
            <img src={notificationIcon} alt="Notifications" className="notif-img" />
            <span className="notif-dot"></span>
          </div>
        </div>
      </header>

      <main className="event-main-content">
        {/* --- HERO BANNER --- */}
        <div className="hero-section">
          <img src={eventHeaderImg} alt="Egypt Gaming Festival" className="hero-bg" />
        
          <div className="hero-tag">★ FEATURED GAME</div>
        </div>

        {/* --- EVENT INFO & STATS --- */}
        <section className="event-intro">
          <h1>EGYPT GAMING FESTIVAL 2025</h1>
          <p className="slogan">PLAY. WIN. CLAIM YOUR GLORY.</p>
          
          <div className="quick-info">
            <span><i className="bi bi-calendar-event"></i> 24 – 26 MAY 2025</span>
            <span><i className="bi bi-clock"></i> 10:00 – 11:00 PM</span>
            <span><i className="bi bi-geo-alt"></i> Cairo Expo City, Egypt</span>
          </div>

          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div key={i} className="stat-card">
                <img src={stat.icon} alt={stat.label} className="stat-png-icon" />
                <h4>{stat.value}</h4>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="booking-bar">
            <div className="price-tag">
              <span>Starting from</span>
              <h3>EGP 250</h3>
            </div>
            <button className="book-btn" onClick={() => navigate('/booking')}>
              BOOK TICKETS
            </button>
          </div>
        </section>

        {/* --- TABS --- */}
        <div className="event-tabs">
          <button className="tab active">About</button>
          <button className="tab">Schedule</button>
          <button className="tab">Speakers</button>
          <button className="tab">Games</button>
        </div>

        {/* --- HIGHLIGHTS --- */}
        <section className="highlights-section">
          <h3 className="section-label">EVENT HIGHLIGHTS</h3>
          <div className="highlights-grid">
            <div className="high-card">
              <img src={esportsThumb} alt="Esports" />
              <span>Esports Tournaments</span>
            </div>
            <div className="high-card">
              <img src={expoThumb} alt="Expo" />
              <span>Gaming Expo</span>
            </div>
            <div className="high-card">
              <img src={liveThumb} alt="Live" />
              <span>Live Performances</span>
            </div>
            <div className="high-card">
              <img src={creatorThumb} alt="Creators" />
              <span>Creator Meetups</span>
            </div>
          </div>
        </section>

        {/* --- INFORMATION CARD --- */}
        <section className="info-card">
          <h3>EVENT INFORMATION</h3>
          <div className="info-flex">
            <div className="info-text">
              <div className="info-item">
                <i className="bi bi-calendar3"></i>
                <div><strong>DATE</strong><p>24 – 26 May 2025</p></div>
              </div>
              <div className="info-item">
                <i className="bi bi-clock"></i>
                <div><strong>TIME</strong><p>10:00 – 11:00 PM</p></div>
              </div>
              <div className="info-item">
                <i className="bi bi-geo-alt-fill"></i>
                <div><strong>LOCATION</strong><p>Cairo Expo City, Cairo, Egypt</p></div>
              </div>
            </div>
            <img src={mapImg} className="map-thumb" alt="Location Map" />
          </div>
        </section>
      </main>

      <Navbar />
    </div>
  );
};

export default EventDetails;