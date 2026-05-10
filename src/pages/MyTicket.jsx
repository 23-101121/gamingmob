import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MyTicket.css';
import './global.css';
import backIcon from '../assets/icon_back.png';
import shareIcon from '../assets/icon_share.png';
import eventThumb from '../assets/featured_box.png';
import qrCodeImg from '../assets/qr_code_sample.png';
import dateIcon from '../assets/icon_date.png';
import timeIcon from '../assets/icon_time.png';
import venueIcon from '../assets/icon_venue.png';
import Navbar from '../components/Navbar';

const MyTicket = () => {
  const navigate = useNavigate();

  return (
    <div className="ticket-screen">
      <header className="ticket-nav">
        <button className="nav-btn" onClick={() => navigate(-1)}>
          <img src={backIcon} alt="back" />
        </button>
        <div className="nav-title">
          <h2>MY TICKET</h2>
          <span>SHOW THIS TICKET AT THE EVENT</span>
        </div>
        <button className="nav-btn">
          <img src={shareIcon} alt="share" />
        </button>
      </header>

      <main className="ticket-content">
        <div className="hub-info">
          <span className="brand">EEHUB</span>
          <span className="ticket-id-top">#EEH2025001B</span>
        </div>

        <div className="digital-ticket">
          <div className="ticket-banner">
            <img src={eventThumb} alt="Event" className="banner-img" />
            <div className="banner-overlay">
              <span className="event-label">EVENT</span>
              <h1 className="event-name">EGYPT GAMING FESTIVAL 2025</h1>
            </div>
          </div>

          <div className="ticket-details">
            <div className="detail-grid">
              <div className="detail-item">
                <div className="label-group">
                  <img src={dateIcon} alt="" className="item-icon" />
                  <span>DATE</span>
                </div>
                <p>24 – 26 MAY 2025</p>
              </div>
              <div className="detail-item">
                <div className="label-group">
                  <img src={timeIcon} alt="" className="item-icon" />
                  <span>TIME</span>
                </div>
                <p>10:00 AM</p>
              </div>
              <div className="detail-item">
                <div className="label-group">
                  <img src={venueIcon} alt="" className="item-icon" />
                  <span>VENUE</span>
                </div>
                <p>CAIRO EXPO CITY</p>
              </div>
            </div>

            <div className="divider-line"></div>

            <div className="holder-grid">
              <div className="detail-item">
                <span>TICKET TYPE</span>
                <p className="cyan-text">VIP ACCESS</p>
              </div>
              <div className="detail-item">
                <span>TICKET HOLDER</span>
                <p>AHMED GAMER</p>
              </div>
            </div>

            <div className="qr-box">
              <div className="qr-bg">
                <img src={qrCodeImg} alt="QR Code" className="qr-code" />
              </div>
            </div>

            <div className="meta-grid">
              <div className="detail-item">
                <span>TICKET ID</span>
                <p>#EEH2025001B</p>
              </div>
              <div className="detail-item text-right">
                <span>PURCHASED</span>
                <p>10 MAY 2025</p>
              </div>
            </div>

            <div className="perforation">
              <div className="punch left"></div>
              <div className="dashed-line"></div>
              <div className="punch right"></div>
            </div>

            <div className="seat-row">
              <div className="seat-card">
                <span>SECTION</span>
                <p className="cyan-text">VIP</p>
              </div>
              <div className="seat-card">
                <span>ROW</span>
                <p className="cyan-text">A12</p>
              </div>
              <div className="seat-card">
                <span>SEAT</span>
                <p className="cyan-text">05</p>
              </div>
            </div>

            <div className="countdown-container">
              <span className="count-label">EVENT STARTS IN</span>
              <div className="timer">
                <div className="time-unit">
                  <span className="cyan-text">02</span>
                  <label>DD</label>
                </div>
                <span className="sep">:</span>
                <div className="time-unit">
                  <span className="cyan-text">15</span>
                  <label>HH</label>
                </div>
                <span className="sep">:</span>
                <div className="time-unit">
                  <span className="cyan-text">30</span>
                  <label>MM</label>
                </div>
                <span className="sep">:</span>
                <div className="time-unit">
                  <span className="cyan-text">39</span>
                  <label>SS</label>
                </div>
              </div>
            </div>

           <button 
  className="map-button" 
  onClick={() => navigate('/venuemap')}
>
  <img src={venueIcon} alt="" className="btn-icon" />
  VIEW EVENT MAP
</button>
          </div>
        </div>
      </main>
       <Navbar />
    </div>
  );
};

export default MyTicket;