import React, { useState } from 'react';
import { Wrench, Star, CheckCircle, RefreshCw, XCircle, Calendar, DollarSign, MapPin, Award, Briefcase, MessageCircle, Shield, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';

const YRMANQuoteReview = () => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showFullGallery, setShowFullGallery] = useState(false);

  const booking = {
    id: 'YRMAN-ABC123',
    service: 'Electrical Repairs',
    description: 'Fix faulty wiring in living room and install new outlets',
    date: '2025-10-20',
    time: 'Morning (8AM - 12PM)',
    address: '123 Main Street, Lekki, Lagos',
    quotedAmount: 25000,
    status: 'Quote Sent',
    createdAt: '2025-10-13 10:30 AM'
  };

  const artisan = {
    id: 1,
    firstName: 'Chidi',
    profilePhoto: 'https://i.pravatar.cc/300?img=12',
    rating: 4.8,
    totalReviews: 156,
    yearsExperience: 8,
    completedJobs: 156,
    skills: ['Electrical Repairs', 'General Repairs', 'AC & TV Installation'],
    bio: 'Experienced electrician with 8 years specializing in residential and commercial electrical work. Certified and insured with a proven track record of quality installations and repairs.',
    portfolioPhotos: [
      'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600',
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600',
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600',
      'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600',
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600',
      'https://images.unsplash.com/photo-1621905252472-9b57d5fc02c6?w=600'
    ],
    reviews: [
      { id: 1, rating: 5, comment: 'Excellent work! Very professional and completed the job ahead of schedule.', customer: 'A.B.', date: '2 weeks ago' },
      { id: 2, rating: 5, comment: 'Great electrician. Fixed all our electrical issues quickly and efficiently.', customer: 'C.D.', date: '1 month ago' },
      { id: 3, rating: 4, comment: 'Good service, neat work. Would recommend.', customer: 'E.F.', date: '2 months ago' }
    ]
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === artisan.portfolioPhotos.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? artisan.portfolioPhotos.length - 1 : prev - 1
    );
  };

  const handleAcceptQuote = () => {
    setShowPaymentModal(true);
  };

  const handleRequestReassignment = () => {
    setShowReassignModal(true);
  };

  const handleDeclineQuote = () => {
    if (window.confirm('Are you sure you want to decline this quote and cancel the booking?')) {
      alert('Booking cancelled. You will be redirected to the dashboard.');
    }
  };

  const handlePaymentConfirm = () => {
    alert('Payment instructions sent! Check your WhatsApp for payment details.');
    setShowPaymentModal(false);
  };

  const handleReassignRequest = () => {
    alert('Reassignment request sent to admin. You will be contacted shortly.');
    setShowReassignModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      <nav className="bg-blue-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Wrench className="h-8 w-8 text-orange-500" />
              <span className="text-white text-2xl font-bold">YRMAN</span>
            </div>
            <a href="/customer-dashboard" className="text-white hover:text-orange-500 transition flex items-center gap-2">
              <ArrowLeft className="h-5 w-5" />
              Back to Dashboard
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Quote Ready for Review</h1>
              <p className="text-gray-600">Review your quote and assigned artisan before proceeding</p>
            </div>
          </div>

          <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
            <p className="text-sm text-orange-800">
              <strong>🔒 Privacy Notice:</strong> Full artisan contact details will be revealed after payment confirmation
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-2">Total Quoted Amount</p>
              <p className="text-4xl font-bold mb-4">₦{booking.quotedAmount.toLocaleString()}</p>
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <p className="text-xs opacity-90 mb-1">Payment held securely by YRMAN until job completion</p>
                <div className="flex items-center gap-2 mt-2">
                  <Shield className="h-4 w-4" />
                  <span className="text-xs font-semibold">100% Money-Back Guarantee</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-bold text-gray-800 mb-4">Booking Details</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-600 font-semibold">Booking ID</p>
                  <p className="text-gray-800">{booking.id}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-semibold">Service</p>
                  <p className="text-gray-800">{booking.service}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-semibold">Description</p>
                  <p className="text-gray-800">{booking.description}</p>
                </div>
                <div className="flex items-start gap-2">
                  <Calendar className="h-4 w-4 text-gray-500 mt-0.5" />
                  <div>
                    <p className="text-gray-600 font-semibold">Scheduled</p>
                    <p className="text-gray-800">{booking.date}</p>
                    <p className="text-gray-600 text-xs">{booking.time}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-gray-500 mt-0.5" />
                  <div>
                    <p className="text-gray-600 font-semibold">Location</p>
                    <p className="text-gray-800">{booking.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 space-y-3">
              <button
                onClick={handleAcceptQuote}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition flex items-center justify-center gap-2 shadow-lg"
              >
                <CheckCircle className="h-5 w-5" />
                Accept Quote & Pay
              </button>

              <button
                onClick={handleRequestReassignment}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
              >
                <RefreshCw className="h-5 w-5" />
                Request Different Artisan
              </button>

              <button
                onClick={handleDeclineQuote}
                className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center justify-center gap-2"
              >
                <XCircle className="h-5 w-5" />
                Decline Quote
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-blue-600 to-orange-500">
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                <div className="absolute bottom-6 left-6 flex items-end gap-4">
                  <img
                    src={artisan.profilePhoto}
                    alt={artisan.firstName}
                    className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover"
                  />
                  <div className="text-white mb-2">
                    <h2 className="text-3xl font-bold">{artisan.firstName}</h2>
                    <p className="text-blue-100">Professional Artisan</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Star className="h-5 w-5 text-yellow-500 fill-current" />
                      <span className="text-2xl font-bold text-gray-800">{artisan.rating}</span>
                    </div>
                    <p className="text-xs text-gray-600">{artisan.totalReviews} reviews</p>
                  </div>

                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Briefcase className="h-5 w-5 text-blue-600" />
                      <span className="text-2xl font-bold text-gray-800">{artisan.yearsExperience}</span>
                    </div>
                    <p className="text-xs text-gray-600">Years Experience</p>
                  </div>

                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Award className="h-5 w-5 text-green-600" />
                      <span className="text-2xl font-bold text-gray-800">{artisan.completedJobs}</span>
                    </div>
                    <p className="text-xs text-gray-600">Jobs Completed</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    Skills & Expertise
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {artisan.skills.map((skill, idx) => (
                      <span key={idx} className="px-3 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-bold text-gray-800 mb-3">About {artisan.firstName}</h3>
                  <p className="text-gray-700 leading-relaxed">{artisan.bio}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-orange-500" />
                Portfolio & Past Work
              </h3>

              <div className="relative mb-4 group">
                <img
                  src={artisan.portfolioPhotos[currentImageIndex]}
                  alt={`Portfolio ${currentImageIndex + 1}`}
                  className="w-full h-96 object-cover rounded-lg cursor-pointer"
                  onClick={() => setShowFullGallery(true)}
                />
                
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 transition"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 transition"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>

                <div className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {artisan.portfolioPhotos.length}
                </div>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {artisan.portfolioPhotos.map((photo, idx) => (
                  <img
                    key={idx}
                    src={photo}
                    alt={`Thumbnail ${idx + 1}`}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-full h-20 object-cover rounded cursor-pointer transition ${
                      idx === currentImageIndex 
                        ? 'ring-4 ring-blue-500 scale-105' 
                        : 'hover:opacity-75'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-blue-600" />
                Customer Reviews
              </h3>

              <div className="space-y-4">
                {artisan.reviews.map(review => (
                  <div key={review.id} className="border-l-4 border-blue-200 pl-4 py-2">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${
                              i < review.rating 
                                ? 'text-yellow-500 fill-current' 
                                : 'text-gray-300'
                            }`} 
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">by {review.customer}</span>
                      <span className="text-xs text-gray-400">• {review.date}</span>
                    </div>
                    <p className="text-gray-700 text-sm italic">"{review.comment}"</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600">
                  ⭐ Average rating: <span className="font-bold text-gray-800">{artisan.rating}/5.0</span> from {artisan.totalReviews} verified customers
                </p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Shield className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-blue-900 mb-1">🔒 Contact Information Protected</p>
                  <p className="text-sm text-blue-800">
                    Full contact details (phone number, full name, address) will be shared after payment confirmation. 
                    This protects both you and our artisans.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Confirm Payment</h3>
            <p className="text-gray-600 mb-6">
              You are about to proceed with payment of <span className="font-bold text-green-600">₦{booking.quotedAmount.toLocaleString()}</span> for this booking.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-800">
                Payment instructions will be sent to your WhatsApp. After payment, send your receipt to confirm.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowPaymentModal(false)}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handlePaymentConfirm}
                className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Proceed
              </button>
            </div>
          </div>
        </div>
      )}

      {showReassignModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Request Different Artisan</h3>
            <p className="text-gray-600 mb-4">
              Please let us know why you would like a different artisan assigned to your booking.
            </p>

            <textarea
              placeholder="Optional: Tell us your reason (e.g., prefer more experience, different specialty, etc.)"
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
            />

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-yellow-800">
                Our admin will review your request and assign a different artisan. You will be notified within 2-4 hours.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowReassignModal(false)}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleReassignRequest}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default YRMANQuoteReview;