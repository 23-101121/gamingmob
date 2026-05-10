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
        <NavLink to="/home" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <img src={homeIcon} className="nav-custom-icon" alt="Home" />
          <span>Home</span>
        </NavLink>

        <NavLink to="/event" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <img src={eventsIcon} className="nav-custom-icon" alt="Events" />
          <span>Events</span>
        </NavLink>

        <div className="nav-center-wrapper">
          <div className="nav-center-btn">
            <div className="logo-glow-wrap">
              <img src={mainLogo} alt="EH Hub" className="nav-center-logo" />
            </div>
          </div>
        </div>

        <NavLink to="/ticket" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <img src={ticketsIcon} className="nav-custom-icon" alt="Ticket" />
          <span>Ticket</span>
        </NavLink>

        <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <img src={profileIcon} className="nav-custom-icon" alt="Profile" />
          <span>Profile</span>
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;