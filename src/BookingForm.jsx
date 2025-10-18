import React, { useState } from 'react';
import { Wrench, Upload, CheckCircle, AlertCircle, Calendar, MapPin, Phone, Mail, User, FileText, Camera, ArrowLeft } from 'lucide-react';

const YRMANBookingForm = () => {
    const [formData, setFormData] = useState({
        service: '',
        fullName: '',
        phone: '',
        email: '',
        address: '',
        description: '',
        preferredDate: '',
        preferredTime: '',
        photos: []
    });

    const [photoPreview, setPhotoPreview] = useState([]);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [bookingId, setBookingId] = useState('');
    const [errors, setErrors] = useState({});

    const services = [
        "Electrical Repairs",
        "Plumbing",
        "AC & TV Installation",
        "Carpentry",
        "Painting",
        "General Repairs",
        "Tailoring & Fashion",
        "Hair & Beauty",
        "Flooring",
        "Cleaning Services",
        "Installation & Mounting",
        "Other Home Repairs"
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handlePhotoUpload = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 5) {
            setErrors(prev => ({ ...prev, photos: 'Maximum 5 photos allowed' }));
            return;
        }
        setFormData(prev => ({
            ...prev,
            photos: files
        }));
        const previews = files.map(file => URL.createObjectURL(file));
        setPhotoPreview(previews);
        if (errors.photos) {
            setErrors(prev => ({ ...prev, photos: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.service) newErrors.service = 'Please select a service';
        if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (formData.phone.trim() && !/^[0-9]{11}$/.test(formData.phone.replace(/\s/g, ''))) {
            newErrors.phone = 'Please enter a valid 11-digit phone number';
        }
        if (!formData.address.trim()) newErrors.address = 'Address is required';
        if (!formData.description.trim()) newErrors.description = 'Job description is required';
        if (!formData.preferredDate) newErrors.preferredDate = 'Preferred date is required';
        if (!formData.preferredTime) newErrors.preferredTime = 'Preferred time is required';
        if (formData.photos.length === 0) newErrors.photos = 'At least one photo is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }
        const newBookingId = 'YRMAN-' + Math.random().toString(36).substr(2, 9).toUpperCase();
        setBookingId(newBookingId);
        // TODO: Firebase integration here
        // await addDoc(collection(db, 'bookings'), {
        //   ...formData,
        //   bookingId: newBookingId,
        //   status: 'Pending Review',
        //   createdAt: new Date(),
        //   paymentStatus: 'Awaiting Payment'
        // });
        console.log('Booking submitted:', { ...formData, bookingId: newBookingId });
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
                <nav className="bg-blue-600 shadow-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16">
                            <div className="flex items-center space-x-2">
                                <Wrench className="h-8 w-8 text-orange-500" />
                                <span className="text-white text-2xl font-bold">YRMAN</span>
                            </div>
                        </div>
                    </div>
                </nav>
                <div className="max-w-3xl mx-auto px-4 py-16">
                    <div className="bg-white rounded-lg shadow-xl p-8 text-center">
                        <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="h-12 w-12 text-green-600" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-800 mb-4">
                            Booking Submitted Successfully!
                        </h1>
                        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
                            <p className="text-gray-600 mb-2">Your Booking ID:</p>
                            <p className="text-3xl font-bold text-blue-600">{bookingId}</p>
                        </div>
                        <p className="text-gray-700 mb-8">
                            We've received your booking request. Our team will review it and contact you via WhatsApp shortly with a price quote.
                        </p>
                        <div className="bg-orange-50 border-2 border-orange-300 rounded-lg p-6 text-left mb-8">
                            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                                <AlertCircle className="h-6 w-6 text-orange-500 mr-2" />
                                Payment Instructions
                            </h2>
                            <div className="space-y-4 text-gray-700">
                                <div>
                                    <p className="font-semibold mb-2">Step 1: Wait for Price Confirmation</p>
                                    <p className="text-sm">Our team will contact you on WhatsApp with the total cost for your service within 2-4 hours.</p>
                                </div>
                                <div>
                                    <p className="font-semibold mb-2">Step 2: Make Payment</p>
                                    <p className="text-sm mb-2">Once you approve the quote, transfer 100% of the amount to:</p>
                                    <div className="bg-white rounded p-3 border border-orange-200">
                                        <p className="font-mono text-sm"><strong>Bank:</strong> [Bank Name]</p>
                                        <p className="font-mono text-sm"><strong>Account Name:</strong> YRMAN Services</p>
                                        <p className="font-mono text-sm"><strong>Account Number:</strong> XXXXXXXXXX</p>
                                    </div>
                                </div>
                                <div>
                                    <p className="font-semibold mb-2">Step 3: Send Payment Proof</p>
                                    <p className="text-sm">After payment, send your receipt/proof to our WhatsApp with your Booking ID: <strong>{bookingId}</strong></p>
                                </div>
                                <div>
                                    <p className="font-semibold mb-2">Step 4: Service Delivery</p>
                                    <p className="text-sm">Once payment is confirmed, we'll assign an artisan and schedule your service.</p>
                                </div>
                                <div className="bg-blue-100 border border-blue-300 rounded p-3 mt-4">
                                    <p className="text-sm font-semibold text-blue-800">
                                        ⚡ Your payment is held securely by YRMAN until job completion. We guarantee quality work or your money back.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a 
                                href="https://wa.me/234XXXXXXXXXX" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
                            >
                                Chat on WhatsApp
                            </a>
                            <button 
                                onClick={() => window.location.href = '/'}
                                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                            >
                                Track Your Booking
                            </button>
                        </div>
                        <p className="text-gray-500 text-sm mt-8">
                            Need help? Contact us at hello@yrman.ng or call +234 XXX XXX XXXX
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
            <nav className="bg-blue-600 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-2">
                            <Wrench className="h-8 w-8 text-orange-500" />
                            <span className="text-white text-2xl font-bold">YRMAN</span>
                        </div>
                        <a href="/" className="text-white hover:text-orange-500 transition flex items-center">
                            <ArrowLeft className="h-5 w-5 mr-2" />
                            Back to Home
                        </a>
                    </div>
                </div>
            </nav>
            <div className="max-w-4xl mx-auto px-4 py-8">
                <div className="bg-white rounded-lg shadow-xl p-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">Book a Service</h1>
                    <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you with a quote</p>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">
                                Select Service <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="service"
                                value={formData.service}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                    errors.service ? 'border-red-500' : 'border-gray-300'
                                }`}
                            >
                                <option value="">Choose a service...</option>
                                {services.map((service, idx) => (
                                    <option key={idx} value={service}>{service}</option>
                                ))}
                            </select>
                            {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                                    <User className="h-4 w-4 mr-2" />
                                    Full Name <span className="text-red-500 ml-1">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleInputChange}
                                    placeholder="John Doe"
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                        errors.fullName ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                />
                                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                            </div>
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                                    <Phone className="h-4 w-4 mr-2" />
                                    Phone Number <span className="text-red-500 ml-1">*</span>
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    placeholder="08012345678"
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                        errors.phone ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                />
                                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                                <Mail className="h-4 w-4 mr-2" />
                                Email (Optional)
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="johndoe@example.com"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                                <MapPin className="h-4 w-4 mr-2" />
                                Service Address <span className="text-red-500 ml-1">*</span>
                            </label>
                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                placeholder="123 Main Street, Area, City, State"
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                    errors.address ? 'border-red-500' : 'border-gray-300'
                                }`}
                            />
                            {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                                <FileText className="h-4 w-4 mr-2" />
                                Describe the Job <span className="text-red-500 ml-1">*</span>
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                placeholder="Please describe what needs to be done in as much detail as possible..."
                                rows="5"
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                    errors.description ? 'border-red-500' : 'border-gray-300'
                                }`}
                            />
                            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                                    <Calendar className="h-4 w-4 mr-2" />
                                    Preferred Date <span className="text-red-500 ml-1">*</span>
                                </label>
                                <input
                                    type="date"
                                    name="preferredDate"
                                    value={formData.preferredDate}
                                    onChange={handleInputChange}
                                    min={new Date().toISOString().split('T')[0]}
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                        errors.preferredDate ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                />
                                {errors.preferredDate && <p className="text-red-500 text-sm mt-1">{errors.preferredDate}</p>}
                            </div>
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">
                                    Preferred Time <span className="text-red-500 ml-1">*</span>
                                </label>
                                <select
                                    name="preferredTime"
                                    value={formData.preferredTime}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                        errors.preferredTime ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                >
                                    <option value="">Select time...</option>
                                    <option value="morning">Morning (8AM - 12PM)</option>
                                    <option value="afternoon">Afternoon (12PM - 4PM)</option>
                                    <option value="evening">Evening (4PM - 7PM)</option>
                                </select>
                                {errors.preferredTime && <p className="text-red-500 text-sm mt-1">{errors.preferredTime}</p>}
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                                <Camera className="h-4 w-4 mr-2" />
                                Upload Photos <span className="text-red-500 ml-1">*</span>
                            </label>
                            <p className="text-sm text-gray-600 mb-3">Upload photos of the area or issue (Max 5 photos, helps us quote accurately)</p>
                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <Upload className="h-10 w-10 text-gray-400 mb-2" />
                                    <p className="text-sm text-gray-600">
                                        <span className="font-semibold">Click to upload</span> or drag and drop
                                    </p>
                                    <p className="text-xs text-gray-500">PNG, JPG up to 10MB each</p>
                                </div>
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    onChange={handlePhotoUpload}
                                    className="hidden"
                                />
                            </label>
                            {photoPreview.length > 0 && (
                                <div className="grid grid-cols-3 md:grid-cols-5 gap-2 mt-4">
                                    {photoPreview.map((preview, idx) => (
                                        <img 
                                            key={idx} 
                                            src={preview} 
                                            alt={`Preview ${idx + 1}`}
                                            className="w-full h-24 object-cover rounded-lg border-2 border-blue-300"
                                        />
                                    ))}
                                </div>
                            )}
                            {errors.photos && <p className="text-red-500 text-sm mt-1">{errors.photos}</p>}
                        </div>
                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-orange-500 text-white py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-orange-600 transition transform hover:scale-105 flex items-center justify-center"
                            >
                                Submit Booking Request
                                <CheckCircle className="ml-2 h-5 w-5" />
                            </button>
                        </div>
                        <p className="text-sm text-gray-500 text-center mt-4">
                            By submitting, you agree to YRMAN's Terms of Service and Privacy Policy
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default YRMANBookingForm;