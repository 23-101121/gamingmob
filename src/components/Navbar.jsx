import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import '../pages/global.css';
import homeIcon from '../assets/nav_home.png';
import eventsIcon from '../assets/nav_events.png';
import ticketsIcon from '../assets/nav_tickets.png';
import profileIcon from '../assets/nav_profile.png';
import mainLogo from '../assets/logo_small.png';


const Navbar = () => {
  return (
    <nav className="bottom-nav">
      <div className="nav-container">
        {/* Home */}
        <NavLink to="/home" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <img src={homeIcon} className="nav-custom-icon" alt="Home" />
          <span>Home</span>
        </NavLink>

        {/* Events */}
        <NavLink to="/event" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <img src={eventsIcon} className="nav-custom-icon" alt="Events" />
          <span>Events</span>
        </NavLink>

        {/* Floating Center Logo - Wrapped in a spacer to maintain flex gap */}
        <div className="nav-center-wrapper">
          <div className="nav-center-btn">
            <div className="logo-glow-wrap">
              <img src={mainLogo} alt="EH Hub" className="nav-center-logo" />
            </div>
          </div>
        </div>

        {/* Tickets */}
        <NavLink to="/ticket" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <img src={ticketsIcon} className="nav-custom-icon" alt="Ticket" />
          <span>Ticket</span>
        </NavLink>

        {/* Profile */}
        <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <img src={profileIcon} className="nav-custom-icon" alt="Profile" />
          <span>Profile</span>
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;