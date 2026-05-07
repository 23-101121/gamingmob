import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Booking.css';

// Asset Imports
import backIcon from '../assets/icon_back.png';
import promoIcon from '../assets/icon_promo.png';
import plusIcon from '../assets/icon_plus.png';
import minusIcon from '../assets/icon_minus.png';

const Booking = () => {
  const navigate = useNavigate();
  
  // Existing States
  const [selectedTicket, setSelectedTicket] = useState('Standard');
  const [quantity, setQuantity] = useState(1);
  const [addons, setAddons] = useState({ merch: false, food: false, parking: false });

  // New Popup States
  const [popup, setPopup] = useState({ show: false, message: '', type: '' });

  const tickets = [
    { id: 'VIP', name: 'VIP Pass', price: 299, desc: ['Front row seats', 'Meet & greet', 'Exclusive merch', 'VIP lounge'] },
    { id: 'Standard', name: 'Standard Pass', price: 149, desc: ['General admission', 'Event access', 'Food court'] },
    { id: 'Early', name: 'Early Bird', price: 99, desc: ['Limited seats', 'General admission', 'Early entry'], tag: 'Limited' }
  ];

  // Function to handle Promo Click
  const handleApplyPromo = () => {
    setPopup({ show: true, message: 'Timeout for this promo, can’t apply', type: 'error' });
    
    // Hide after 3 seconds (standard for errors)
    setTimeout(() => {
      setPopup({ show: false, message: '', type: '' });
    }, 3000);
  };

  // Function to handle Payment Click
  const handlePayment = () => {
    setPopup({ show: true, message: 'Payment Approved!', type: 'success' });
    
    // Hide after 5 seconds as requested
    setTimeout(() => {
      setPopup({ show: false, message: '', type: '' });
      // Optional: navigate home after approval
      // navigate('/'); 
    }, 5000);
  };

  const calculateTotal = () => {
    const base = tickets.find(t => t.id === selectedTicket).price * quantity;
    const addonPrice = (addons.merch ? 49 : 0) + (addons.food ? 29 : 0) + (addons.parking ? 19 : 0);
    return base + addonPrice;
  };

  return (
    <div className="booking-page">
      {/* POPUP COMPONENT */}
      {popup.show && (
        <div className={`global-popup ${popup.type} fade-in`}>
          <div className="popup-content">
            {popup.type === 'success' ? '' : ''} {popup.message}
          </div>
        </div>
      )}

      <header className="booking-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <img src={backIcon} alt="Back" className="nav-icon-img" />
        </button>
        <h2>Select Ticket Type</h2>
      </header>

      <main className="booking-content">
        {/* Ticket Types Section */}
        <div className="section-block">
          {tickets.map(ticket => (
            <div 
              key={ticket.id} 
              className={`ticket-card ${selectedTicket === ticket.id ? 'active' : ''}`}
              onClick={() => setSelectedTicket(ticket.id)}
            >
              <div className="ticket-info">
                <div className="ticket-title-row">
                  <h3>{ticket.name}</h3>
                  {ticket.tag && <span className="limit-tag">{ticket.tag}</span>}
                </div>
                <h4 className="ticket-price">${ticket.price}</h4>
                <ul>
                  {ticket.desc.map((item, idx) => <li key={idx}>• {item}</li>)}
                </ul>
              </div>
              <div className="radio-circle">
                {selectedTicket === ticket.id && <div className="radio-inner"></div>}
              </div>
            </div>
          ))}
        </div>

        {/* Quantity Section */}
        <div className="section-block">
          <h3 className="section-title">Quantity</h3>
          <div className="quantity-control">
            <span>Number of tickets</span>
            <div className="stepper">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <img src={minusIcon} alt="minus" className="step-icon" />
              </button>
              <span className="qty-num">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>
                <img src={plusIcon} alt="plus" className="step-icon" />
              </button>
            </div>
          </div>
        </div>

        {/* Add-ons Section */}
        <div className="section-block">
          <h3 className="section-title">Add-ons</h3>
          {['merch', 'food', 'parking'].map((item) => (
            <div key={item} className="addon-item" onClick={() => setAddons({...addons, [item]: !addons[item]})}>
              <div className="addon-text">
                <strong>{item === 'merch' ? 'Event Merch Pack' : item === 'food' ? 'Food & Beverage' : 'VIP Parking'}</strong>
                <span>${item === 'merch' ? '49' : item === 'food' ? '29' : '19'}</span>
              </div>
              <div className={`custom-checkbox ${addons[item] ? 'checked' : ''}`}></div>
            </div>
          ))}
        </div>

        {/* Promo Code Section */}
        <div className="section-block">
          <h3 className="section-title">Promo Code</h3>
          <div className="promo-input">
            <img src={promoIcon} alt="promo" className="input-icon-img" />
            <input type="text" placeholder="Enter promo code" />
            <button className="apply-btn" onClick={handleApplyPromo}>Apply</button>
          </div>
        </div>

        {/* Price Summary */}
        <div className="price-summary">
          <h3 className="section-title">Price Summary</h3>
          <div className="summary-row">
            <span>{selectedTicket} Pass × {quantity}</span>
            <span>${tickets.find(t => t.id === selectedTicket).price * quantity}</span>
          </div>
          <div className="total-row">
            <strong>Total</strong>
            <strong className="total-amount">${calculateTotal()}</strong>
          </div>
        </div>

        <button className="payment-btn" onClick={handlePayment}>
          Continue to Payment
        </button>
      </main>
    </div>
  );
};

export default Booking;