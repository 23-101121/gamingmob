import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Splash from './pages/Splash'; 
import OnboardingOne from './pages/OnboardingOne';
import OnboardingTwo from './pages/OnboardingTwo';
import OnboardingThree from './pages/OnboardingThree';
import Login from './pages/Login';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import Booking from './pages/Booking';
import MyTicket from './pages/MyTicket';
import NotificationsPage from './pages/NotificationsPage';
import RateAppPage from './pages/RateAppPage';
import VenueMap from './pages/VenueMap';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} /> 
        <Route path="/onboarding" element={<OnboardingOne />} />
        <Route path="/onboardingtwo" element={<OnboardingTwo />} />
        <Route path="/onboardingthree" element={<OnboardingThree />} />
         <Route path="/login" element={<Login />} />
         <Route path="/home" element={<Home />} />
          <Route path="/event" element={<EventDetails />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/ticket" element={<MyTicket />} />
         <Route path="/notifications" element={<NotificationsPage />} />
         <Route path="/profile" element={<RateAppPage />} />
         <Route path="/venuemap" element={<VenueMap />} />






      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;