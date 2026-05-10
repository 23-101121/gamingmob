import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NotificationsPage.css';
import './global.css';

import backIcon from '../assets/icon_back.png';
import eventIcon from '../assets/icon_date.png'; 
import ticketIcon from '../assets/icon_ticket.png'; 
import offerIcon from '../assets/icon_promo.png';
import bellIcon from '../assets/notification_icon.png'; 

const NotificationsPage = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');

  const notifications = [
    {
      id: 1,
      type: 'Events',
      title: 'New Event Alert',
      desc: 'Valorant Championship is now open for booking',
      time: '2m ago',
      isNew: true,
      icon: eventIcon,
      color: 'cyan'
    },
    {
      id: 2,
      type: 'Tickets',
      title: 'Ticket Confirmed',
      desc: 'Your ticket for Egypt Gaming Festival has been confirmed',
      time: '1h ago',
      isNew: true,
      icon: ticketIcon,
      color: 'purple'
    },
    {
      id: 3,
      type: 'Offers',
      title: 'Special Offer',
      desc: 'Get 20% off on FIFA Tournament tickets',
      time: '3h ago',
      isNew: false,
      icon: offerIcon,
      color: 'orange'
    },
    {
      id: 4,
      type: 'Events',
      title: 'Event Reminder',
      desc: 'Egypt Gaming Festival starts in 10 days',
      time: '1d ago',
      isNew: false,
      icon: bellIcon,
      color: 'cyan'
    },
    {
      id: 5,
      type: 'Tickets',
      title: 'Ticket Update',
      desc: 'Your seat has been upgraded to VIP section',
      time: '2d ago',
      isNew: false,
      icon: ticketIcon,
      color: 'purple'
    }
  ];

  const filteredNotifications = filter === 'All' 
    ? notifications 
    : notifications.filter(n => n.type === filter);

  return (
    <div className="notifications-screen fade-in">
      <header className="notif-header">
        <button className="back-btn-circle" onClick={() => navigate(-1)}>
          <img src={backIcon} alt="back" />
        </button>
        <h1>Notifications</h1>
      </header>

      <div className="filter-bar">
        {['All', 'Events', 'Tickets', 'Offers'].map((tab) => (
          <button 
            key={tab}
            className={`filter-tab ${filter === tab ? 'active' : ''}`}
            onClick={() => setFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <main className="notif-list">
        {filteredNotifications.map((notif) => (
          <div key={notif.id} className={`notif-card ${notif.isNew ? 'unread' : ''}`}>
            <div className={`icon-box ${notif.color}`}>
              <img src={notif.icon} alt="" />
            </div>
            
            <div className="notif-content">
              <div className="notif-top-row">
                <h3>{notif.title}</h3>
                {notif.isNew && <div className="new-dot"></div>}
              </div>
              <p>{notif.desc}</p>
              <span className="notif-time">{notif.time}</span>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default NotificationsPage;