import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './LandingPage.jsx';
import BookingForm from './BookingForm.jsx';
import CustomerDashboard from './CustomerDashboard.jsx';
import AdminDashboard from './AdminDashboard.jsx';
import QuoteReview from './QuoteReview.jsx';
import LoginSignup from './LoginSignup.jsx';
import ArtisanManagement from './ArtisanManagement.jsx';
import ReviewSystem from './ReviewSystem.jsx';
import PasswordSystem from './PasswordSystem.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/book" element={<BookingForm />} />
        <Route path="/login" element={<LoginSignup />} />
        <Route path="/customer/dashboard" element={<CustomerDashboard />} />
        <Route path="/customer/quote/:id" element={<QuoteReview />} />
        <Route path="/customer/review/:id" element={<ReviewSystem />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/artisans" element={<ArtisanManagement />} />
        <Route path="/admin/password" element={<PasswordSystem />} />
      </Routes>
    </Router>
  );
}

export default App;