import React, { useState } from 'react';
import { Wrench, Bell, Search, Eye, MessageCircle, Calendar, DollarSign, CheckCircle, Clock, User, LogOut, Package, X } from 'lucide-react';

const YRMANCustomerDashboard = () => {
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [showNotifications, setShowNotifications] = useState(false);

    const customer = {
        name: 'John Doe',
        phone: '+234 801 234 5678',
        email: 'john.doe@example.com'
    };

    const notifications = [
        {
            id: 1,
            type: 'quote',
            title: 'Quote Ready for Booking #YRMAN-ABC123',
            message: 'We have prepared a quote of ₦25,000 for your Electrical Repairs service.',
            time: '2 hours ago',
            read: false
        },
        {
            id: 2,
            type: 'payment',
            title: 'Payment Confirmed - Booking #YRMAN-XYZ789',
            message: 'Your payment has been confirmed. An artisan will be assigned shortly.',
            time: '1 day ago',
            read: false
        },
        {
            id: 3,
            type: 'status',
            title: 'Job Completed - Booking #YRMAN-DEF456',
            message: 'Your Plumbing service has been completed. Please confirm to release payment.',
            time: '2 days ago',
            read: true
        }
    ];

    const bookings = [
        {
            id: 'YRMAN-ABC123',
            service: 'Electrical Repairs',
            description: 'Fix faulty wiring in living room',
            date: '2025-10-15',
            time: 'Morning (8AM - 12PM)',
            status: 'Quote Sent',
            paymentStatus: 'Awaiting Payment',
            amount: 25000,
            createdAt: '2025-10-12',
            artisan: null,
            timeline: [
                { status: 'Booking Submitted', date: '2025-10-12 10:30 AM', completed: true },
                { status: 'Quote Sent', date: '2025-10-12 2:15 PM', completed: true },
                { status: 'Payment Pending', date: '-', completed: false },
                { status: 'Artisan Assigned', date: '-', completed: false },
                { status: 'Job Completed', date: '-', completed: false }
            ]
        },
        {
            id: 'YRMAN-XYZ789',
            service: 'Plumbing',
            description: 'Kitchen sink leaking',
            date: '2025-10-14',
            time: 'Afternoon (12PM - 4PM)',
            status: 'Artisan Assigned',
            paymentStatus: 'Payment Confirmed',
            amount: 18000,
            createdAt: '2025-10-11',
            artisan: {
                name: 'Chidi Okafor',
                phone: '+234 802 345 6789',
                rating: 4.8
            },
            timeline: [
                { status: 'Booking Submitted', date: '2025-10-11 9:00 AM', completed: true },
                { status: 'Quote Sent', date: '2025-10-11 11:30 AM', completed: true },
                { status: 'Payment Confirmed', date: '2025-10-11 3:45 PM', completed: true },
                { status: 'Artisan Assigned', date: '2025-10-12 10:00 AM', completed: true },
                { status: 'Job Scheduled', date: '2025-10-14 12:00 PM', completed: false }
            ]
        },
        {
            id: 'YRMAN-DEF456',
            service: 'Painting',
            description: 'Paint bedroom walls',
            date: '2025-10-10',
            time: 'Morning (8AM - 12PM)',
            status: 'Completed',
            paymentStatus: 'Paid',
            amount: 35000,
            createdAt: '2025-10-08',
            artisan: {
                name: 'Ahmed Ibrahim',
                phone: '+234 803 456 7890',
                rating: 4.9
            },
            timeline: [
                { status: 'Booking Submitted', date: '2025-10-08 2:00 PM', completed: true },
                { status: 'Quote Sent', date: '2025-10-08 4:30 PM', completed: true },
                { status: 'Payment Confirmed', date: '2025-10-09 9:00 AM', completed: true },
                { status: 'Artisan Assigned', date: '2025-10-09 11:00 AM', completed: true },
                { status: 'Job Completed', date: '2025-10-10 3:30 PM', completed: true }
            ]
        }
    ];

    const getStatusColor = (status) => {
        const colors = {
            'Pending Review': 'bg-gray-100 text-gray-800',
            'Quote Sent': 'bg-yellow-100 text-yellow-800',
            'Payment Pending': 'bg-orange-100 text-orange-800',
            'Payment Confirmed': 'bg-green-100 text-green-800',
            'Artisan Assigned': 'bg-blue-100 text-blue-800',
            'In Progress': 'bg-purple-100 text-purple-800',
            'Completed': 'bg-green-100 text-green-800',
            'Cancelled': 'bg-red-100 text-red-800'
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const getPaymentStatusColor = (status) => {
        const colors = {
            'Awaiting Payment': 'bg-red-100 text-red-800',
            'Payment Pending': 'bg-orange-100 text-orange-800',
            'Payment Confirmed': 'bg-green-100 text-green-800',
            'Paid': 'bg-green-100 text-green-800'
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const filteredBookings = bookings.filter(booking => {
        const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;
        const matchesSearch = booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                                 booking.service.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    const stats = {
        total: bookings.length,
        active: bookings.filter(b => !['Completed', 'Cancelled'].includes(b.status)).length,
        completed: bookings.filter(b => b.status === 'Completed').length
    };

    const unreadNotifications = notifications.filter(n => !n.read).length;

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Top Navigation */}
            <nav className="bg-blue-600 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2">
                            <Wrench className="h-8 w-8 text-orange-500" />
                            <span className="text-white text-2xl font-bold">YRMAN</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <button
                                    onClick={() => setShowNotifications(!showNotifications)}
                                    className="text-white hover:text-orange-500 transition relative"
                                >
                                    <Bell className="h-6 w-6" />
                                    {unreadNotifications > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                            {unreadNotifications}
                                        </span>
                                    )}
                                </button>
                                {showNotifications && (
                                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
                                        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                                            <h3 className="font-bold text-gray-800">Notifications</h3>
                                            <button onClick={() => setShowNotifications(false)}>
                                                <X className="h-5 w-5 text-gray-500" />
                                            </button>
                                        </div>
                                        {notifications.map(notif => (
                                            <div
                                                key={notif.id}
                                                className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                                                    !notif.read ? 'bg-blue-50' : ''
                                                }`}
                                            >
                                                <div className="flex items-start space-x-3">
                                                    <div className={`p-2 rounded-full ${
                                                        notif.type === 'quote' ? 'bg-yellow-100' :
                                                        notif.type === 'payment' ? 'bg-green-100' :
                                                        'bg-blue-100'
                                                    }`}>
                                                        {notif.type === 'quote' && <DollarSign className="h-4 w-4 text-yellow-600" />}
                                                        {notif.type === 'payment' && <CheckCircle className="h-4 w-4 text-green-600" />}
                                                        {notif.type === 'status' && <Clock className="h-4 w-4 text-blue-600" />}
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="font-semibold text-sm text-gray-800">{notif.title}</p>
                                                        <p className="text-xs text-gray-600 mt-1">{notif.message}</p>
                                                        <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div className="flex items-center space-x-2">
                                <User className="h-6 w-6 text-white" />
                                <span className="text-white hidden md:block">{customer.name}</span>
                            </div>
                            <button className="text-white hover:text-orange-500 transition">
                                <LogOut className="h-6 w-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Welcome back, {customer.name}!</h1>
                    <p className="text-gray-600 mt-2">Manage your bookings and track your service requests</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Total Bookings</p>
                                <p className="text-3xl font-bold text-gray-800 mt-2">{stats.total}</p>
                            </div>
                            <div className="bg-blue-100 p-3 rounded-full">
                                <Package className="h-8 w-8 text-blue-600" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Active Jobs</p>
                                <p className="text-3xl font-bold text-orange-500 mt-2">{stats.active}</p>
                            </div>
                            <div className="bg-orange-100 p-3 rounded-full">
                                <Clock className="h-8 w-8 text-orange-500" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Completed</p>
                                <p className="text-3xl font-bold text-green-600 mt-2">{stats.completed}</p>
                            </div>
                            <div className="bg-green-100 p-3 rounded-full">
                                <CheckCircle className="h-8 w-8 text-green-600" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by booking ID or service..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="all">All Status</option>
                            <option value="Pending Review">Pending Review</option>
                            <option value="Quote Sent">Quote Sent</option>
                            <option value="Payment Confirmed">Payment Confirmed</option>
                            <option value="Artisan Assigned">Artisan Assigned</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                            New Booking
                        </button>
                    </div>
                </div>
                <div className="space-y-4">
                    {filteredBookings.map(booking => (
                        <div key={booking.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-bold text-gray-800">{booking.id}</h3>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(booking.status)}`}>
                                            {booking.status}
                                        </span>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPaymentStatusColor(booking.paymentStatus)}`}>
                                            {booking.paymentStatus}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 mb-1">
                                        <span className="font-semibold">Service:</span> {booking.service}
                                    </p>
                                    <p className="text-gray-600 mb-1">
                                        <span className="font-semibold">Scheduled:</span> {booking.date} - {booking.time}
                                    </p>
                                    {booking.amount && (
                                        <p className="text-gray-800 font-semibold mt-2">
                                            Amount: ₦{booking.amount.toLocaleString()}
                                        </p>
                                    )}
                                    {booking.artisan && (
                                        <p className="text-gray-600 mt-1">
                                            <span className="font-semibold">Artisan:</span> {booking.artisan.name} ⭐ {booking.artisan.rating}
                                        </p>
                                    )}
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setSelectedBooking(booking)}
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                                    >
                                        <Eye className="h-4 w-4" />
                                        View Details
                                    </button>
                                    <a
                                        href="https://wa.me/234XXXXXXXXXX"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition flex items-center gap-2"
                                    >
                                        <MessageCircle className="h-4 w-4" />
                                        WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredBookings.length === 0 && (
                        <div className="bg-white rounded-lg shadow-md p-12 text-center">
                            <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-600 text-lg">No bookings found</p>
                            <p className="text-gray-500 text-sm mt-2">Try adjusting your search or filter</p>
                        </div>
                    )}
                </div>
            </div>
            {selectedBooking && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
                            <h2 className="text-2xl font-bold text-gray-800">Booking Details</h2>
                            <button onClick={() => setSelectedBooking(null)}>
                                <X className="h-6 w-6 text-gray-500 hover:text-gray-700" />
                            </button>
                        </div>
                        <div className="p-6 space-y-6">
                            <div>
                                <h3 className="font-bold text-gray-800 mb-3">Booking Information</h3>
                                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                                    <p><span className="font-semibold">Booking ID:</span> {selectedBooking.id}</p>
                                    <p><span className="font-semibold">Service:</span> {selectedBooking.service}</p>
                                    <p><span className="font-semibold">Description:</span> {selectedBooking.description}</p>
                                    <p><span className="font-semibold">Scheduled:</span> {selectedBooking.date} - {selectedBooking.time}</p>
                                    <p><span className="font-semibold">Submitted:</span> {selectedBooking.createdAt}</p>
                                    {selectedBooking.amount && (
                                        <p><span className="font-semibold">Amount:</span> ₦{selectedBooking.amount.toLocaleString()}</p>
                                    )}
                                </div>
                            </div>
                            {selectedBooking.artisan && (
                                <div>
                                    <h3 className="font-bold text-gray-800 mb-3">Assigned Artisan</h3>
                                    <div className="bg-blue-50 rounded-lg p-4 space-y-2">
                                        <p><span className="font-semibold">Name:</span> {selectedBooking.artisan.name}</p>
                                        <p><span className="font-semibold">Phone:</span> {selectedBooking.artisan.phone}</p>
                                        <p><span className="font-semibold">Rating:</span> ⭐ {selectedBooking.artisan.rating}/5.0</p>
                                    </div>
                                </div>
                            )}
                            <div>
                                <h3 className="font-bold text-gray-800 mb-3">Progress Timeline</h3>
                                <div className="space-y-3">
                                    {selectedBooking.timeline.map((step, idx) => (
                                        <div key={idx} className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                                step.completed ? 'bg-green-500' : 'bg-gray-300'
                                            }`}>
                                                {step.completed ? (
                                                    <CheckCircle className="h-5 w-5 text-white" />
                                                ) : (
                                                    <Clock className="h-5 w-5 text-gray-500" />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <p className={`font-semibold ${step.completed ? 'text-gray-800' : 'text-gray-500'}`}>
                                                    {step.status}
                                                </p>
                                                <p className="text-sm text-gray-500">{step.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <a
                                    href="https://wa.me/234XXXXXXXXXX"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition text-center"
                                >
                                    Contact Support
                                </a>
                                {selectedBooking.status === 'Completed' && selectedBooking.paymentStatus === 'Payment Confirmed' && (
                                    <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                                        Confirm & Release Payment
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default YRMANCustomerDashboard;