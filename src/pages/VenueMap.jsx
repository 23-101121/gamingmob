import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './VenueMap.css';
import './global.css';

import backIcon from '../assets/icon_back.png';
import locateIcon from '../assets/icon_venue.png'; // Using venue icon as locate button
import zoomInIcon from '../assets/icon_zoom_in.png'; 
import zoomOutIcon from '../assets/icon_zoom_out.png';

const VenueMap = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Stage', 'Gaming', 'Food', 'Expo'];

 const zones = [
  { id: 'main', label: 'Main', type: 'Stage', top: '35%', left: '50%', class: 'purple' },
  { id: 'gaming', label: 'Gaming', type: 'Gaming', top: '55%', left: '30%', class: 'cyan' },
  { id: 'food', label: 'Food', type: 'Food', top: '55%', left: '75%', class: 'orange' },
  { id: 'merch', label: 'Merch', type: 'Expo', top: '78%', left: '20%', class: 'pink' },
  { id: 'expo', label: 'Expo', type: 'Expo', top: '75%', left: '55%', class: 'green' },
  { id: 'vip', label: 'VIP', type: 'Gaming', top: '78%', left: '85%', class: 'yellow' },
  { id: 'entrance', label: 'Entrance', type: 'All', top: '95%', left: '50%', class: 'border-cyan' },
];

  return (
    <div className="map-screen fade-in">
      <header className="ticket-nav">
        <button className="nav-btn" onClick={() => navigate(-1)}>
          <img src={backIcon} alt="back" />
        </button>
        <div className="nav-title">
          <h2>Venue Map</h2>
        
        </div>
        <button className="nav-btn">
          <img src={locateIcon} alt="share" />
        </button>
      </header>

      <div className="map-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-pill ${activeFilter === cat ? 'active' : ''}`}
            onClick={() => setActiveFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <main className="map-main-container">
        <div className="map-static-canvas">
          {zones.map((zone) => (
            <div
              key={zone.id}
              className={`map-zone ${zone.class} ${
                activeFilter !== 'All' && activeFilter !== zone.type ? 'dimmed' : ''
              }`}
              style={{ top: zone.top, left: zone.left }}
            >
              {zone.label}
            </div>
          ))}
        </div>

        <div className="zoom-controls">
          <button className="zoom-btn">
             <img src={zoomInIcon} alt="+" />
          </button>
          <button className="zoom-btn">
             <img src={zoomOutIcon} alt="-" />
          </button>
        </div>
      </main>
    </div>
  );
};

export default VenueMap;