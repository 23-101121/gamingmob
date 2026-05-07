import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Home.css';

// Assets
import featuredImg from '../assets/featured_box.png';
import starIcon from '../assets/star_icon.png';
import valorantImg from '../assets/valorant_trending.png';
import techExpoImg from '../assets/tech_trending.png';
import pubgBanner from '../assets/pubg_mobile.png';
import avatarImg from '../assets/user_avatar.png';
import notificationIcon from '../assets/notification_icon.png';

// Category Icons
import gamingIcon from '../assets/cat_gaming.png';
import esportsIcon from '../assets/cat_esports.png';
import techIcon from '../assets/cat_tech.png';
import liveIcon from '../assets/cat_live.png';
import cultureIcon from '../assets/cat_culture.png';

const Home = () => {
  const navigate = useNavigate();

  const categories = [
    { id: 1, name: 'Gaming', icon: gamingIcon, active: true },
    { id: 2, name: 'Esports', icon: esportsIcon },
    { id: 3, name: 'Tech', icon: techIcon },
    { id: 4, name: 'Live', icon: liveIcon },
    { id: 5, name: 'Culture', icon: cultureIcon },
  ];

  return (
    <div className="home-container fade-in">
      {/* --- HEADER --- */}
      <header className="home-header">
        <div className="header-left">
          <img src={avatarImg} className="profile-avatar" alt="User" />
          <div className="welcome-text">
            <span>Welcome back,</span>
            <h2>Gamer!</h2>
          </div>
        </div>
        <div className="header-right">
          <div className="notif-circle" onClick={() => navigate('/notifications')}>
            <img src={notificationIcon} alt="Notifications" className="notif-img" />
            <span className="notif-dot"></span>
          </div>
        </div>
      </header>

      <main className="home-main">
        {/* Search */}
        <div className="search-bar">
          <i className="bi bi-search"></i>
          <input type="text" placeholder="Search events, tournaments..." />
        </div>

        {/* Featured Section */}
        <section className="featured-section slide-up">
          <div className="featured-card">
            <img src={featuredImg} className="card-bg" alt="Featured" />
            <div className="card-overlay">
              <div className="feat-badge">
                <img src={starIcon} className="badge-star-icon" alt="" />
                <span>FEATURED</span>
              </div>
              <h3>EGYPT GAMING FESTIVAL 2025</h3>
              <p><i className="bi bi-geo-alt"></i> Cairo, Egypt</p>
              <button className="feat-btn" onClick={() => navigate('/event')}>
               ABOUT EVENT
              </button>
            </div>
          </div>
        </section>

        {/* Categories */}
        <div className="category-scroll slide-up-delayed">
          {categories.map((cat) => (
            <div key={cat.id} className={`cat-card ${cat.active ? 'active' : ''}`}>
              <div className="cat-icon-bg">
                <img src={cat.icon} alt={cat.name} />
              </div>
              <span>{cat.name}</span>
            </div>
          ))}
        </div>

        {/* Trending Events */}
        <section className="section-group slide-up-delayed">
          <div className="section-title">
            <h3>TRENDING EVENTS</h3>
            <button className="view-all">View all</button>
          </div>
          <div className="trending-row">
            <div className="trend-card">
              <img src={valorantImg} alt="Valorant" />
              <div className="trend-overlay">
                <span className="tag live">LIVE</span>
                <h4>VALORANT DIAMOND TOUR</h4>
                <p>Cairo, Egypt</p>
              </div>
            </div>
            <div className="trend-card">
              <img src={techExpoImg} alt="Tech" />
              <div className="trend-overlay">
                <span className="tag hot">HOT</span>
                <h4>FUTURE TECH EXPO 2025</h4>
                <p>Cairo, Egypt</p>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming PUBG Banner */}
        <section className="section-group slide-up-delayed">
          <div className="section-title">
            <h3>UPCOMING EVENTS</h3>
            <button className="view-all">View all</button>
          </div>
          <div className="upcoming-banner">
            <img src={pubgBanner} className="banner-bg" alt="PUBG" />
            <div className="banner-info">
              <div className="banner-date">
                <span className="date-num">20</span>
                <span className="date-mo">MAY</span>
              </div>
              <div className="banner-text">
                <h4>PUBG MOBILE SU...</h4>
                <p>Istanbul, Turkey</p>
              </div>
              <button className="banner-btn" onClick={() => navigate('/booking')}>
                BOOK NOW
              </button>
            </div>
          </div>
        </section>
      </main>

      <Navbar />
    </div>
  );
};

export default Home;