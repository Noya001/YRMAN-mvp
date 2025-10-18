import React, { useState } from 'react';
import { Wrench, Shield, Smile, Users, Zap, Droplet, Tv, Hammer, Paintbrush, Shirt, Scissors, LayoutGrid, Sparkles, Settings, Home, Menu, X, ArrowRight, CheckCircle, Clock, DollarSign } from 'lucide-react';

const YRMANLanding = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const services = [
        { icon: Zap, name: "Electrical Repairs", desc: "Wiring, sockets, lighting fixes and electrical safety." },
        { icon: Droplet, name: "Plumbing", desc: "Leak fixes, pipework, bathroom and kitchen plumbing." },
        { icon: Tv, name: "AC & TV Installation", desc: "AC servicing/installation and TV mounting setups." },
        { icon: Hammer, name: "Carpentry", desc: "Furniture repairs, fittings, shelves and woodwork." },
        { icon: Paintbrush, name: "Painting", desc: "Interior/exterior painting and finishing touches." },
        { icon: Wrench, name: "General Repairs", desc: "Handyman services and general household fixes." },
        { icon: Shirt, name: "Tailoring & Fashion", desc: "Custom clothing, adjustments, and creative fashion design." },
        { icon: Scissors, name: "Hair & Beauty", desc: "Professional grooming, hairstyling, and beauty services." },
        { icon: LayoutGrid, name: "Flooring", desc: "Floor installation, repairs, and finishing." },
        { icon: Sparkles, name: "Cleaning Services", desc: "Deep cleaning, regular maintenance, and sanitization." },
        { icon: Settings, name: "Installation & Mounting", desc: "Shelves, fixtures, TVs, and equipment mounting." },
        { icon: Home, name: "Other Home Repairs", desc: "Various home maintenance and repair services." }
    ];

    const whyChoose = [
        { icon: Shield, title: "Verified Hands", desc: "We vet artisans so you get reliable people who know their craft.", color: "bg-orange-500" },
        { icon: Wrench, title: "Reliable Work", desc: "Quality first approach. We stand by the work our artisans deliver.", color: "bg-white" },
        { icon: Smile, title: "Stress-Free Experience", desc: "Clear bookings, simple communication, and dependable follow through.", color: "bg-white" },
        { icon: Users, title: "Empowering Youth", desc: "We create opportunities for trained artisans to earn and grow.", color: "bg-white" }
    ];

    const howItWorks = [
        { icon: CheckCircle, title: "Book Your Service", desc: "Select the service you need and submit your request with details." },
        { icon: DollarSign, title: "Pay Securely", desc: "Make full payment upfront. YRMAN holds your funds securely until job completion." },
        { icon: Clock, title: "Get It Done", desc: "Our verified artisan arrives, completes the job, and you confirm satisfaction." }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Navigation */}
            <nav className="bg-blue-600 shadow-lg sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <div className="flex items-center space-x-2">
                            <Wrench className="h-8 w-8 text-orange-500" />
                            <span className="text-white text-2xl font-bold">YRMAN</span>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex space-x-8">
                            <a href="#home" className="text-white hover:text-orange-500 transition">Home</a>
                            <a href="#services" className="text-white hover:text-orange-500 transition">Services</a>
                            <a href="#how-it-works" className="text-white hover:text-orange-500 transition">How It Works</a>
                            <a href="#about" className="text-white hover:text-orange-500 transition">About</a>
                            <a href="#contact" className="text-white hover:text-orange-500 transition">Contact</a>
                        </div>

                        {/* CTA Buttons */}
                        <div className="hidden md:flex space-x-4">
                            <button className="text-white hover:text-orange-500 transition">Login</button>
                            <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition">
                                Sign Up
                            </button>
                        </div>

                        {/* Mobile menu button */}
                        <button 
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden text-white"
                        >
                            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden bg-blue-700">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            <a href="#home" className="block px-3 py-2 text-white hover:bg-blue-800 rounded">Home</a>
                            <a href="#services" className="block px-3 py-2 text-white hover:bg-blue-800 rounded">Services</a>
                            <a href="#how-it-works" className="block px-3 py-2 text-white hover:bg-blue-800 rounded">How It Works</a>
                            <a href="#about" className="block px-3 py-2 text-white hover:bg-blue-800 rounded">About</a>
                            <a href="#contact" className="block px-3 py-2 text-white hover:bg-blue-800 rounded">Contact</a>
                            <button className="w-full text-left px-3 py-2 text-white hover:bg-blue-800 rounded">Login</button>
                            <button className="w-full bg-orange-500 text-white px-3 py-2 rounded hover:bg-orange-600">Sign Up</button>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section id="home" className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            Your Man for Every Fix.
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
                            Connect with verified artisans for all your home and personal service needs. Quality work, transparent pricing, hassle-free experience.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-orange-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-orange-600 transition transform hover:scale-105 flex items-center justify-center">
                                Book a Service Now
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </button>
                            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition">
                                Learn More
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose YRMAN */}
            <section className="bg-blue-500 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-yellow-300 mb-12">
                        Why Choose YRMAN?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {whyChoose.map((item, idx) => (
                            <div 
                                key={idx}
                                className={`${item.color} ${item.color === 'bg-white' ? 'text-gray-800' : 'text-white'} p-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1`}
                            >
                                <item.icon className={`h-12 w-12 mb-4 ${item.color === 'bg-white' ? 'text-blue-600' : 'text-white'}`} />
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className={item.color === 'bg-white' ? 'text-gray-600' : 'text-white'}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="bg-orange-500 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-yellow-300 mb-12">
                        Our Services
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {services.map((service, idx) => (
                            <div 
                                key={idx}
                                className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer"
                            >
                                <service.icon className="h-12 w-12 text-orange-500 mb-4" />
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{service.name}</h3>
                                <p className="text-gray-600 mb-4">{service.desc}</p>
                                <button className="text-blue-600 font-semibold hover:text-blue-800 flex items-center">
                                    Book Now
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-blue-600 mb-12">
                        How It Works
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {howItWorks.map((step, idx) => (
                            <div key={idx} className="text-center">
                                <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                                    <step.icon className="h-10 w-10 text-blue-600" />
                                </div>
                                <div className="bg-orange-500 text-white rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-4 font-bold">
                                    {idx + 1}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">{step.title}</h3>
                                <p className="text-gray-600">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="bg-gradient-to-r from-blue-600 to-orange-500 py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Ready to Get Started?
                    </h2>
                    <p className="text-xl text-white mb-8">
                        Book your first service today and experience the YRMAN difference.
                    </p>
                    <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105">
                        Book a Service Now
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-blue-900 text-white py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <div className="flex items-center space-x-2 mb-4">
                                <Wrench className="h-8 w-8 text-orange-500" />
                                <span className="text-2xl font-bold">YRMAN</span>
                            </div>
                            <p className="text-blue-200">Your Man for Every Fix.</p>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
                            <ul className="space-y-2">
                                <li><a href="#services" className="text-blue-200 hover:text-orange-500">Services</a></li>
                                <li><a href="#how-it-works" className="text-blue-200 hover:text-orange-500">How It Works</a></li>
                                <li><a href="#about" className="text-blue-200 hover:text-orange-500">About</a></li>
                                <li><a href="#contact" className="text-blue-200 hover:text-orange-500">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
                            <p className="text-blue-200">Email: hello@yrman.ng</p>
                            <p className="text-blue-200">Phone: +234 XXX XXX XXXX</p>
                        </div>
                    </div>
                    <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-200">
                        © 2025 YRMAN — Your Man for Every Fix.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default YRMANLanding;