import React, { useState } from 'react';
import { Wrench, LayoutDashboard, Package, Users, DollarSign, Settings, LogOut, Search, Eye, Edit, CheckCircle, Clock, TrendingUp, AlertCircle, Phone, Mail, MapPin, Calendar, X, Plus } from 'lucide-react';

const YRMANAdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [showArtisanModal, setShowArtisanModal] = useState(false);

    const [artisans] = useState([
        { id: 1, name: 'Chidi Okafor', phone: '+234 802 345 6789', skills: ['Plumbing', 'General Repairs'], activeJobs: 2, rating: 4.8 },
        { id: 2, name: 'Ahmed Ibrahim', phone: '+234 803 456 7890', skills: ['Painting', 'Carpentry'], activeJobs: 1, rating: 4.9 },
        { id: 3, name: 'Blessing Eze', phone: '+234 804 567 8901', skills: ['Hair & Beauty', 'Tailoring & Fashion'], activeJobs: 3, rating: 4.7 },
        { id: 4, name: 'Ibrahim Musa', phone: '+234 805 678 9012', skills: ['Electrical Repairs', 'AC & TV Installation'], activeJobs: 0, rating: 4.6 },
        { id: 5, name: 'Emeka Nwosu', phone: '+234 806 789 0123', skills: ['Flooring', 'Installation & Mounting'], activeJobs: 1, rating: 4.8 }
    ]);

    const [bookings, setBookings] = useState([
        {
            id: 'YRMAN-ABC123',
            customer: { name: 'John Doe', phone: '+234 801 234 5678', email: 'john@example.com', address: '123 Main St, Abuja' },
            service: 'Electrical Repairs',
            description: 'Fix faulty wiring in living room',
            date: '2025-10-15',
            time: 'Morning (8AM - 12PM)',
            status: 'Quote Sent',
            paymentStatus: 'Awaiting Payment',
            amount: 25000,
            artisanId: null,
            createdAt: '2025-10-12 10:30 AM',
            photos: 3
        },
        {
            id: 'YRMAN-XYZ789',
            customer: { name: 'Jane Smith', phone: '+234 802 345 6789', email: 'jane@example.com', address: '456 Oak Ave, Lagos' },
            service: 'Plumbing',
            description: 'Kitchen sink leaking',
            date: '2025-10-14',
            time: 'Afternoon (12PM - 4PM)',
            status: 'Artisan Assigned',
            paymentStatus: 'Payment Confirmed',
            amount: 18000,
            artisanId: 1,
            createdAt: '2025-10-11 9:00 AM',
            photos: 2
        },
        {
            id: 'YRMAN-DEF456',
            customer: { name: 'Mike Johnson', phone: '+234 803 456 7890', email: 'mike@example.com', address: '789 Pine Rd, Port Harcourt' },
            service: 'Painting',
            description: 'Paint bedroom walls',
            date: '2025-10-10',
            time: 'Morning (8AM - 12PM)',
            status: 'Completed',
            paymentStatus: 'Awaiting Release',
            amount: 35000,
            artisanId: 2,
            createdAt: '2025-10-08 2:00 PM',
            photos: 4
        },
        {
            id: 'YRMAN-GHI789',
            customer: { name: 'Sarah Williams', phone: '+234 804 567 8901', email: 'sarah@example.com', address: '321 Elm St, Kano' },
            service: 'Hair & Beauty',
            description: 'Bridal makeup and styling',
            date: '2025-10-16',
            time: 'Morning (8AM - 12PM)',
            status: 'Pending Review',
            paymentStatus: 'Pending',
            amount: null,
            artisanId: null,
            createdAt: '2025-10-12 3:45 PM',
            photos: 1
        },
        {
            id: 'YRMAN-JKL012',
            customer: { name: 'David Brown', phone: '+234 805 678 9012', email: 'david@example.com', address: '654 Maple Dr, Ibadan' },
            service: 'AC & TV Installation',
            description: 'Install new AC unit in master bedroom',
            date: '2025-10-17',
            time: 'Afternoon (12PM - 4PM)',
            status: 'Payment Confirmed',
            paymentStatus: 'Payment Confirmed',
            amount: 45000,
            artisanId: null,
            createdAt: '2025-10-12 11:20 AM',
            photos: 2
        }
    ]);

    const updateBookingStatus = (bookingId, newStatus) => {
        setBookings(prev => prev.map(b =>
            b.id === bookingId ? { ...b, status: newStatus } : b
        ));
    };

    const updatePaymentStatus = (bookingId, newStatus) => {
        setBookings(prev => prev.map(b =>
            b.id === bookingId ? { ...b, paymentStatus: newStatus } : b
        ));
    };

    const assignArtisan = (bookingId, artisanId) => {
        setBookings(prev => prev.map(b =>
            b.id === bookingId ? { ...b, artisanId, status: 'Artisan Assigned' } : b
        ));
    };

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

    const filteredBookings = bookings.filter(booking => {
        const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;
        const matchesSearch = booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            booking.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            booking.service.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    const stats = {
        total: bookings.length,
        pending: bookings.filter(b => b.status === 'Pending Review').length,
        active: bookings.filter(b => !['Completed', 'Cancelled', 'Pending Review'].includes(b.status)).length,
        revenue: bookings.filter(b => b.amount).reduce((sum, b) => sum + b.amount, 0),
        escrow: bookings.filter(b => b.paymentStatus === 'Payment Confirmed' || b.paymentStatus === 'Awaiting Release').reduce((sum, b) => sum + (b.amount || 0), 0)
    };

    const getArtisanName = (artisanId) => {
        const artisan = artisans.find(a => a.id === artisanId);
        return artisan ? artisan.name : 'Not Assigned';
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="fixed inset-y-0 left-0 w-64 bg-blue-900 text-white">
                <div className="p-6 border-b border-blue-800">
                    <div className="flex items-center space-x-2">
                        <Wrench className="h-8 w-8 text-orange-500" />
                        <span className="text-2xl font-bold">YRMAN</span>
                    </div>
                    <p className="text-blue-300 text-sm mt-2">Admin Panel</p>
                </div>

                <nav className="p-4 space-y-2">
                    <button
                        onClick={() => setActiveTab('dashboard')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                            activeTab === 'dashboard' ? 'bg-blue-800 text-white' : 'text-blue-200 hover:bg-blue-800'
                        }`}
                    >
                        <LayoutDashboard className="h-5 w-5" />
                        <span>Dashboard</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('bookings')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                            activeTab === 'bookings' ? 'bg-blue-800 text-white' : 'text-blue-200 hover:bg-blue-800'
                        }`}
                    >
                        <Package className="h-5 w-5" />
                        <span>All Bookings</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('artisans')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                            activeTab === 'artisans' ? 'bg-blue-800 text-white' : 'text-blue-200 hover:bg-blue-800'
                        }`}
                    >
                        <Users className="h-5 w-5" />
                        <span>Artisans</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('payments')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                            activeTab === 'payments' ? 'bg-blue-800 text-white' : 'text-blue-200 hover:bg-blue-800'
                        }`}
                    >
                        <DollarSign className="h-5 w-5" />
                        <span>Payments</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('settings')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                            activeTab === 'settings' ? 'bg-blue-800 text-white' : 'text-blue-200 hover:bg-blue-800'
                        }`}
                    >
                        <Settings className="h-5 w-5" />
                        <span>Settings</span>
                    </button>
                </nav>

                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-800">
                    <button className="w-full flex items-center space-x-3 px-4 py-3 text-blue-200 hover:bg-blue-800 rounded-lg transition">
                        <LogOut className="h-5 w-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="ml-64 p-8">
                {/* Dashboard Tab */}
                {activeTab === 'dashboard' && (
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard Overview</h1>
                        {/* ...dashboard content... */}
                    </div>
                )}

                {/* All Bookings Tab */}
                {activeTab === 'bookings' && (
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 mb-8">All Bookings</h1>
                        {/* ...bookings content... */}
                    </div>
                )}

                {/* Artisans Tab */}
                {activeTab === 'artisans' && (
                    <div>
                        <div className="flex justify-between items-center mb-8">
                            <h1 className="text-3xl font-bold text-gray-800">Artisans Management</h1>
                            <button
                                onClick={() => setShowArtisanModal(true)}
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                            >
                                <Plus className="h-5 w-5" />
                                Add Artisan
                            </button>
                        </div>
                        {/* ...artisans content... */}
                    </div>
                )}

                {/* Payments Tab */}
                {activeTab === 'payments' && (
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 mb-8">Payment Management</h1>
                        {/* ...payments content... */}
                    </div>
                )}

                {/* Settings Tab */}
                {activeTab === 'settings' && (
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 mb-8">Settings</h1>
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <p className="text-gray-600">Settings configuration coming soon...</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Booking Detail Modal */}
            {selectedBooking && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
                            <h2 className="text-2xl font-bold text-gray-800">Booking Details - {selectedBooking.id}</h2>
                            <button onClick={() => setSelectedBooking(null)}>
                                <X className="h-6 w-6 text-gray-500 hover:text-gray-700" />
                            </button>
                        </div>
                        {/* ...modal content... */}
                    </div>
                </div>
            )}
        </div>
    );
};

export default YRMANAdminDashboard;