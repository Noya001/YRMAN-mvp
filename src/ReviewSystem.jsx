import React, { useState } from 'react';
import { Wrench, Star, ThumbsUp, Camera, X, CheckCircle, AlertCircle, Send, Shield, User, Calendar, Flag } from 'lucide-react';

const YRMANReviewSystem = () => {
  const [activeView, setActiveView] = useState('submit');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewPhotos, setReviewPhotos] = useState([]);
  const [photoPreview, setPhotoPreview] = useState([]);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const booking = {
    id: 'YRMAN-ABC123',
    service: 'Electrical Repairs',
    artisan: {
      id: 1,
      name: 'Chidi Okafor',
      profilePhoto: 'https://i.pravatar.cc/150?img=12'
    },
    completedDate: '2025-10-15',
    amount: 25000
  };

  const [reviews, setReviews] = useState([
    {
      id: 1,
      bookingId: 'YRMAN-XYZ789',
      artisanId: 1,
      customerId: 101,
      customerInitials: 'J.D.',
      rating: 5,
      comment: 'Excellent work! Very professional and completed the job ahead of schedule. The wiring is perfect and he cleaned up after himself. Highly recommend!',
      photos: [
        'https://images.unsplash.com/photo-1621905252472-9b57d5fc02c6?w=400',
        'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400'
      ],
      date: '2025-10-10',
      verified: true,
      helpful: 12,
      status: 'approved'
    },
    {
      id: 2,
      bookingId: 'YRMAN-DEF456',
      artisanId: 1,
      customerId: 102,
      customerInitials: 'S.M.',
      rating: 5,
      comment: 'Great electrician! Fixed all our electrical issues quickly and efficiently. Very knowledgeable and explained everything clearly.',
      photos: [],
      date: '2025-09-28',
      verified: true,
      helpful: 8,
      status: 'approved'
    },
    {
      id: 3,
      bookingId: 'YRMAN-GHI789',
      artisanId: 1,
      customerId: 103,
      customerInitials: 'A.B.',
      rating: 4,
      comment: 'Good service and neat work. Arrived on time and finished the job as promised. Would recommend.',
      photos: ['https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400'],
      date: '2025-09-15',
      verified: true,
      helpful: 5,
      status: 'approved'
    },
    {
      id: 4,
      bookingId: 'YRMAN-NEW001',
      artisanId: 1,
      customerId: 104,
      customerInitials: 'M.K.',
      rating: 5,
      comment: 'Outstanding work! This is pending moderation.',
      photos: [],
      date: '2025-10-13',
      verified: true,
      helpful: 0,
      status: 'pending'
    }
  ]);

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    if (reviewPhotos.length + files.length > 3) {
      setError('Maximum 3 photos allowed');
      return;
    }

    setReviewPhotos(prev => [...prev, ...files]);
    const newPreviews = files.map(file => URL.createObjectURL(file));
    setPhotoPreview(prev => [...prev, ...newPreviews]);
    setError('');
  };

  const removePhoto = (index) => {
    setReviewPhotos(prev => prev.filter((_, i) => i !== index));
    setPhotoPreview(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmitReview = () => {
    if (rating === 0) {
      setError('Please select a rating');
      return;
    }

    if (!reviewText.trim()) {
      setError('Please write a review');
      return;
    }

    if (reviewText.length < 20) {
      setError('Review must be at least 20 characters');
      return;
    }

    const newReview = {
      id: Date.now(),
      bookingId: booking.id,
      artisanId: booking.artisan.id,
      customerId: 999,
      customerInitials: 'Y.U.',
      rating,
      comment: reviewText,
      photos: photoPreview,
      date: new Date().toISOString().split('T')[0],
      verified: true,
      helpful: 0,
      status: 'pending'
    };

    setReviews(prev => [newReview, ...prev]);
    setSuccess('Review submitted successfully! It will be visible after admin approval.');
    
    setTimeout(() => {
      setRating(0);
      setReviewText('');
      setReviewPhotos([]);
      setPhotoPreview([]);
      setError('');
    }, 2000);
  };

  const handleApproveReview = (reviewId) => {
    setReviews(prev => prev.map(r => 
      r.id === reviewId ? { ...r, status: 'approved' } : r
    ));
  };

  const handleRejectReview = (reviewId) => {
    if (window.confirm('Are you sure you want to reject this review?')) {
      setReviews(prev => prev.map(r => 
        r.id === reviewId ? { ...r, status: 'rejected' } : r
      ));
    }
  };

  const handleDeleteReview = (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review permanently?')) {
      setReviews(prev => prev.filter(r => r.id !== reviewId));
    }
  };

  const markHelpful = (reviewId) => {
    setReviews(prev => prev.map(r => 
      r.id === reviewId ? { ...r, helpful: r.helpful + 1 } : r
    ));
  };

  const approvedReviews = reviews.filter(r => r.status === 'approved');
  const averageRating = approvedReviews.length > 0 
    ? (approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length).toFixed(1)
    : 0;

  const ratingBreakdown = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: approvedReviews.filter(r => r.rating === star).length,
    percentage: approvedReviews.length > 0 
      ? (approvedReviews.filter(r => r.rating === star).length / approvedReviews.length * 100).toFixed(0)
      : 0
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Wrench className="h-8 w-8 text-orange-500" />
              <span className="text-white text-2xl font-bold">YRMAN</span>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setActiveView('submit')}
                className={`text-white px-4 py-2 rounded-lg transition ${
                  activeView === 'submit' ? 'bg-blue-800' : 'hover:bg-blue-700'
                }`}
              >
                Submit Review
              </button>
              <button
                onClick={() => setActiveView('display')}
                className={`text-white px-4 py-2 rounded-lg transition ${
                  activeView === 'display' ? 'bg-blue-800' : 'hover:bg-blue-700'
                }`}
              >
                View Reviews
              </button>
              <button
                onClick={() => setActiveView('admin')}
                className={`text-white px-4 py-2 rounded-lg transition ${
                  activeView === 'admin' ? 'bg-blue-800' : 'hover:bg-blue-700'
                }`}
              >
                Admin Panel
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeView === 'submit' && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
                <img
                  src={booking.artisan.profilePhoto}
                  alt={booking.artisan.name}
                  className="w-16 h-16 rounded-full border-2 border-blue-300"
                />
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Rate Your Experience</h1>
                  <p className="text-gray-600">
                    {booking.service} by {booking.artisan.name}
                  </p>
                  <p className="text-sm text-gray-500">Booking ID: {booking.id}</p>
                </div>
              </div>

              {success && (
                <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-green-800">{success}</p>
                </div>
              )}

              {error && (
                <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              <div className="mb-8">
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  How would you rate this service? <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="transition transform hover:scale-110"
                    >
                      <Star
                        className={`h-12 w-12 ${
                          star <= (hoverRating || rating)
                            ? 'text-yellow-500 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {rating > 0 && (
                  <p className="text-sm text-gray-600 mt-2">
                    You selected: <span className="font-bold">
                      {rating === 5 ? 'Excellent' : rating === 4 ? 'Very Good' : rating === 3 ? 'Good' : rating === 2 ? 'Fair' : 'Poor'}
                    </span>
                  </p>
                )}
              </div>

              <div className="mb-8">
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  Share your experience <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Tell us about your experience with this artisan. What did they do well? What could be improved?"
                  rows="6"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-2">
                  {reviewText.length} characters (minimum 20)
                </p>
              </div>

              <div className="mb-8">
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  Add photos of completed work (Optional)
                </label>
                <p className="text-sm text-gray-600 mb-3">
                  Show others the quality of work. Max 3 photos.
                </p>

                {photoPreview.length < 3 && (
                  <label className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition cursor-pointer mb-4">
                    <div className="flex items-center gap-2">
                      <Camera className="h-5 w-5" />
                      <span>Upload Photos</span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                )}

                {photoPreview.length > 0 && (
                  <div className="grid grid-cols-3 gap-4">
                    {photoPreview.map((preview, idx) => (
                      <div key={idx} className="relative group">
                        <img
                          src={preview}
                          alt={`Upload ${idx + 1}`}
                          className="w-full h-32 object-cover rounded-lg border-2 border-gray-200"
                        />
                        <button
                          onClick={() => removePhoto(idx)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 opacity-0 group-hover:opacity-100 transition"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-semibold mb-1">Privacy Notice</p>
                    <p>Your review will show only your initials (e.g., J.D.) to protect your privacy. Reviews are verified and moderated before appearing publicly.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleSubmitReview}
                className="w-full bg-gradient-to-r from-blue-600 to-orange-500 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-orange-600 transition flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="h-5 w-5" />
                Submit Review
              </button>
            </div>
          </div>
        )}

        {activeView === 'display' && (
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Customer Reviews</h1>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg">
                  <p className="text-6xl font-bold text-gray-800 mb-2">{averageRating}</p>
                  <div className="flex justify-center mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-6 w-6 ${
                          star <= Math.round(averageRating)
                            ? 'text-yellow-500 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-600">Based on {approvedReviews.length} reviews</p>
                </div>

                <div className="col-span-2 space-y-2">
                  {ratingBreakdown.map(({ star, count, percentage }) => (
                    <div key={star} className="flex items-center gap-3">
                      <div className="flex items-center gap-1 w-20">
                        <span className="text-sm font-semibold text-gray-700">{star}</span>
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      </div>
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-yellow-500 h-3 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 w-12">{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                {approvedReviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-200 pb-6 last:border-0">
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                        <User className="h-6 w-6 text-blue-600" />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-gray-800">{review.customerInitials}</span>
                          {review.verified && (
                            <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs">
                              <CheckCircle className="h-3 w-3" />
                              <span>Verified</span>
                            </div>
                          )}
                          <span className="text-sm text-gray-500">• {review.date}</span>
                        </div>

                        <div className="flex mb-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${
                                star <= review.rating
                                  ? 'text-yellow-500 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>

                        <p className="text-gray-700 mb-3">{review.comment}</p>

                        {review.photos && review.photos.length > 0 && (
                          <div className="flex gap-2 mb-3">
                            {review.photos.map((photo, idx) => (
                              <img
                                key={idx}
                                src={photo}
                                alt={`Review photo ${idx + 1}`}
                                className="w-24 h-24 object-cover rounded-lg border-2 border-gray-200 cursor-pointer hover:opacity-75 transition"
                              />
                            ))}
                          </div>
                        )}

                        <button
                          onClick={() => markHelpful(review.id)}
                          className="text-sm text-gray-600 hover:text-blue-600 transition flex items-center gap-1"
                        >
                          <ThumbsUp className="h-4 w-4" />
                          Helpful ({review.helpful})
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeView === 'admin' && (
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Review Moderation</h1>

              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="bg-green-50 rounded-lg p-6 text-center">
                  <p className="text-3xl font-bold text-green-600">{reviews.filter(r => r.status === 'approved').length}</p>
                  <p className="text-gray-600">Approved</p>
                </div>
                <div className="bg-yellow-50 rounded-lg p-6 text-center">
                  <p className="text-3xl font-bold text-yellow-600">{reviews.filter(r => r.status === 'pending').length}</p>
                  <p className="text-gray-600">Pending</p>
                </div>
                <div className="bg-red-50 rounded-lg p-6 text-center">
                  <p className="text-3xl font-bold text-red-600">{reviews.filter(r => r.status === 'rejected').length}</p>
                  <p className="text-gray-600">Rejected</p>
                </div>
              </div>

              <div className="space-y-4">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className={`border-2 rounded-lg p-6 ${
                      review.status === 'pending' ? 'border-yellow-300 bg-yellow-50' :
                      review.status === 'approved' ? 'border-green-300 bg-green-50' :
                      'border-red-300 bg-red-50'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-gray-800">{review.customerInitials}</span>
                          <span className="text-sm text-gray-500">• Booking: {review.bookingId}</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            review.status === 'pending' ? 'bg-yellow-200 text-yellow-800' :
                            review.status === 'approved' ? 'bg-green-200 text-green-800' :
                            'bg-red-200 text-red-800'
                          }`}>
                            {review.status.toUpperCase()}
                          </span>
                        </div>
                        <div className="flex mb-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${
                                star <= review.rating
                                  ? 'text-yellow-500 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">{review.date}</span>
                    </div>

                    <p className="text-gray-700 mb-3">{review.comment}</p>

                    {review.photos && review.photos.length > 0 && (
                      <div className="flex gap-2 mb-4">
                        {review.photos.map((photo, idx) => (
                          <img
                            key={idx}
                            src={photo}
                            alt={`Review photo ${idx + 1}`}
                            className="w-20 h-20 object-cover rounded-lg border-2 border-gray-200"
                          />
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2">
                      {review.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApproveReview(review.id)}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2"
                          >
                            <CheckCircle className="h-4 w-4" />
                            Approve
                          </button>
                          <button
                            onClick={() => handleRejectReview(review.id)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition flex items-center gap-2"
                          >
                            <X className="h-4 w-4" />
                            Reject
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => handleDeleteReview(review.id)}
                        className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition flex items-center gap-2"
                      >
                        <Flag className="h-4 w-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default YRMANReviewSystem;