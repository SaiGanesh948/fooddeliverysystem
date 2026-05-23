import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ShoppingBag, 
  Truck, 
  Award, 
  MapPin, 
  Search, 
  ArrowRight, 
  Star, 
  ShieldCheck,
  Menu,
  X,
  Clock,
  ThumbsUp
} from 'lucide-react';

const LandingPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    // Go to customer dashboard if logged in, else redirect to login/register
    if (user) {
      navigate('/customer-dashboard', { state: { search: searchQuery } });
    } else {
      navigate('/register', { state: { search: searchQuery } });
    }
  };

  const handleExploreClick = () => {
    if (user) {
      navigate(user.role === 'restaurant' ? '/restaurant-dashboard' : '/customer-dashboard');
    } else {
      navigate('/register');
    }
  };

  // Mock featured dishes
  const featuredDishes = [
    {
      id: 1,
      name: 'Signature Cheese Explosion Burger',
      restaurant: 'BurgerCraft Lab',
      price: '$12.99',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
      tag: 'Best Seller',
      time: '15-20 min'
    },
    {
      id: 2,
      name: 'Truffle Mushroom Stone-Baked Pizza',
      restaurant: 'Pizzeria Bella',
      price: '$18.50',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
      tag: 'Trending',
      time: '20-25 min'
    },
    {
      id: 3,
      name: 'Premium Salmon Sashimi Platter',
      restaurant: 'Zen Sushi Lounge',
      price: '$24.00',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
      tag: 'Premium Choice',
      time: '25-30 min'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 glass border-b border-slate-200/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <div className="bg-orange-500 text-white p-2.5 rounded-2xl shadow-lg shadow-orange-500/30 flex items-center justify-center transform hover:rotate-12 transition-transform duration-300">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-slate-800 bg-clip-text text-transparent">
                Bite<span className="text-orange-500 font-black">Swift</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-semibold text-slate-600 hover:text-orange-500 transition-colors duration-200">
                Features
              </a>
              <a href="#featured-menu" className="text-sm font-semibold text-slate-600 hover:text-orange-500 transition-colors duration-200">
                Popular Dishes
              </a>
              <a href="#how-it-works" className="text-sm font-semibold text-slate-600 hover:text-orange-500 transition-colors duration-200">
                How It Works
              </a>
            </div>

            {/* Desktop CTA/Auth buttons */}
            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <>
                  <Link 
                    to={user.role === 'restaurant' ? '/restaurant-dashboard' : '/customer-dashboard'}
                    className="text-sm font-semibold text-slate-700 hover:text-orange-500 transition-all duration-200"
                  >
                    Dashboard ({user.name})
                  </Link>
                  <button 
                    onClick={logout}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 hover:border-orange-200 text-sm font-semibold text-slate-700 hover:text-orange-500 hover:bg-orange-50/30 transition-all duration-200"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/login"
                    className="px-5 py-2.5 text-sm font-semibold text-slate-700 hover:text-orange-500 transition-all duration-200"
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register"
                    className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-semibold shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Register Now
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 hover:text-slate-900 focus:outline-none p-2 rounded-xl hover:bg-slate-100/80 transition-all duration-200"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu, show/hide based on menu state */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-lg animate-fade-in">
            <div className="px-4 pt-4 pb-6 space-y-3 shadow-lg">
              <a 
                href="#features" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-500 transition-all duration-200"
              >
                Features
              </a>
              <a 
                href="#featured-menu" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-500 transition-all duration-200"
              >
                Popular Dishes
              </a>
              <a 
                href="#how-it-works" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-500 transition-all duration-200"
              >
                How It Works
              </a>
              <hr className="border-slate-100 my-2" />
              {user ? (
                <div className="space-y-2 px-2">
                  <div className="text-sm text-slate-500 font-medium px-2 py-1">Logged in as {user.name}</div>
                  <Link
                    to={user.role === 'restaurant' ? '/restaurant-dashboard' : '/customer-dashboard'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl transition-all duration-200"
                  >
                    Go to Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-center py-3 border border-red-100 hover:bg-red-50 text-red-500 font-bold rounded-xl transition-all duration-200"
                  >
                    Log Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 px-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-center py-3 border border-slate-200 hover:border-orange-200 font-bold text-slate-700 hover:text-orange-500 rounded-xl transition-all duration-200"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-center py-3 bg-orange-500 hover:bg-orange-600 font-bold text-white rounded-xl shadow-md shadow-orange-500/20 transition-all duration-200"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative py-12 md:py-24 overflow-hidden flex-grow flex items-center">
        {/* Soft decorative background glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-100/50 rounded-full blur-3xl -z-10 pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-50/50 rounded-full blur-3xl -z-10 pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            {/* Hero Left */}
            <div className="md:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-xs sm:text-sm font-bold tracking-wide transform hover:scale-102 transition-transform duration-200">
                <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-ping"></span>
                🔥 Super fast delivery in your city
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Craving Satisfied <br className="hidden sm:inline" />
                in <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Minutes.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-xl font-normal leading-relaxed">
                Order from the best local restaurants. Fast delivery, verified safety standards, and real-time tracking right to your doorstep.
              </p>

              {/* Simulated Search bar */}
              <form onSubmit={handleSearchSubmit} className="max-w-md">
                <div className="relative flex items-center bg-white p-2 rounded-2xl shadow-xl shadow-slate-100 border border-slate-100 group focus-within:border-orange-200 transition-all duration-300">
                  <div className="pl-3 text-slate-400">
                    <MapPin className="h-5 w-5 text-orange-500" />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter your delivery address..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent border-0 pl-2 pr-4 py-3 focus:outline-none focus:ring-0 text-sm font-semibold text-slate-800 placeholder:text-slate-400"
                  />
                  <button
                    type="submit"
                    className="hidden sm:flex items-center gap-1.5 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 transition-all duration-200 cursor-pointer"
                  >
                    Find Food
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <button
                  type="submit"
                  className="w-full mt-3 sm:hidden flex items-center justify-center gap-1.5 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 transition-all duration-200"
                >
                  Find Food
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={handleExploreClick}
                  className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl shadow-xl shadow-orange-500/30 hover:shadow-orange-600/40 hover:-translate-y-1 active:translate-y-0 transition-all duration-200 flex items-center gap-2 cursor-pointer group"
                >
                  Explore Menu
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
                
                {!user && (
                  <Link
                    to="/login"
                    className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 hover:text-orange-500 font-bold rounded-2xl border border-slate-200 hover:border-orange-200 shadow-md hover:shadow-lg hover:-translate-y-1 active:translate-y-0 transition-all duration-200 flex items-center justify-center cursor-pointer"
                  >
                    Login to Account
                  </Link>
                )}
              </div>

              {/* Hero Stats / Trust Badges */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/80 max-w-lg">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">500+</div>
                  <div className="text-xs text-slate-500 font-medium">Partner Restaurants</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">10k+</div>
                  <div className="text-xs text-slate-500 font-medium">Happy Customers</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">15 min</div>
                  <div className="text-xs text-slate-500 font-medium">Avg Delivery Time</div>
                </div>
              </div>
            </div>

            {/* Hero Right: Premium Plate Visual */}
            <div className="md:col-span-5 relative flex justify-center items-center">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-orange-400 to-amber-200 flex items-center justify-center p-3 shadow-2xl animate-float">
                <img
                  src="/hero-dish.png"
                  alt="Delicious Hamburger and Fries Plate"
                  className="w-[94%] h-[94%] object-contain rounded-full shadow-lg"
                  onError={(e) => {
                    // Fallback to high-quality unsplash burger if local image fails
                    e.target.src = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80';
                  }}
                />
                
                {/* Floating badge 1: Delivery Time */}
                <div className="absolute -top-4 -left-4 bg-white p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                  <div className="p-2 bg-orange-100 text-orange-600 rounded-xl">
                    <Truck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Fast Delivery</p>
                    <p className="text-xs font-extrabold text-slate-800">15-20 Min Guarantee</p>
                  </div>
                </div>

                {/* Floating badge 2: High Rating */}
                <div className="absolute bottom-6 -right-6 bg-white p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                  <div className="p-2 bg-amber-100 text-amber-600 rounded-xl">
                    <Star className="h-5 w-5 fill-amber-500 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Rating</p>
                    <p className="text-xs font-extrabold text-slate-800">4.9 Stars (5k+ reviews)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Visual Features Section */}
      <section id="features" className="py-20 bg-slate-100/50 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Choose BiteSwift?
            </h2>
            <p className="text-slate-600 font-medium leading-relaxed">
              We connect you with your favorite dining experiences, engineered with state-of-the-art logistics.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {/* Feature 1: Fast Delivery */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left group">
              <div className="p-4 bg-orange-50 text-orange-500 rounded-2xl w-fit group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                <Truck className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mt-6 mb-3">Lightning Fast Delivery</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our optimized routing algorithms ensure your meal is dispatched to the closest rider instantly. We guarantee delivery in under 25 minutes.
              </p>
              <div className="mt-6 flex items-center gap-1.5 text-xs text-orange-600 font-bold">
                <span>Real-time Order Tracking</span>
                <Clock className="h-3.5 w-3.5" />
              </div>
            </div>

            {/* Feature 2: Trusted Restaurants */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left group">
              <div className="p-4 bg-amber-50 text-amber-500 rounded-2xl w-fit group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                <Award className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mt-6 mb-3">Trusted Restaurants</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We partner only with A-grade certified culinary establishments. Each restaurant is thoroughly checked for hygiene, taste, and premium packaging standards.
              </p>
              <div className="mt-6 flex items-center gap-1.5 text-xs text-amber-600 font-bold">
                <span>100% Quality Guaranteed</span>
                <ShieldCheck className="h-3.5 w-3.5" />
              </div>
            </div>

            {/* Feature 3: Live Service & Support */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left group sm:col-span-2 lg:col-span-1">
              <div className="p-4 bg-blue-50 text-blue-500 rounded-2xl w-fit group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                <ThumbsUp className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mt-6 mb-3">Seamless Experience</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                From our customizable mobile menu choices to our friendly, around-the-clock support center, your satisfaction remains our ultimate business objective.
              </p>
              <div className="mt-6 flex items-center gap-1.5 text-xs text-blue-600 font-bold">
                <span>24/7 Priority Support</span>
                <ThumbsUp className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu Preview Section */}
      <section id="featured-menu" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div className="text-left max-w-xl space-y-2">
              <span className="text-xs uppercase font-extrabold text-orange-500 tracking-wider">Top Curated Eats</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Trending Near You
              </h2>
              <p className="text-slate-500 text-sm">
                Get a sneak peek of our daily top-rated options crafted by master chefs.
              </p>
            </div>
            
            <button
              onClick={handleExploreClick}
              className="group flex items-center gap-1 text-sm font-bold text-orange-500 hover:text-orange-600 transition-colors duration-200"
            >
              View Full Menu 
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredDishes.map((dish) => (
              <div 
                key={dish.id} 
                className="bg-white rounded-3xl border border-slate-200/60 overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col text-left group"
              >
                {/* Dish Image */}
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-bold text-slate-800 shadow-sm">
                    {dish.tag}
                  </div>
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Dish Details */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-xs font-bold text-slate-400">{dish.restaurant}</p>
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-bold bg-amber-50 px-2 py-0.5 rounded-lg">
                        <Star className="h-3 w-3 fill-current" />
                        {dish.rating}
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-slate-900 line-clamp-1 group-hover:text-orange-500 transition-colors duration-200">
                      {dish.name}
                    </h3>
                  </div>

                  <div className="mt-6 flex justify-between items-center pt-4 border-t border-slate-100">
                    <div>
                      <span className="text-xs text-slate-400 font-bold uppercase block tracking-wider">Price</span>
                      <span className="text-xl font-extrabold text-slate-900">{dish.price}</span>
                    </div>

                    <button
                      onClick={handleExploreClick}
                      className="px-4 py-2 bg-orange-50 hover:bg-orange-500 text-orange-600 hover:text-white rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer"
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-slate-800">
            {/* Brand Logo & Info */}
            <div className="col-span-2 md:col-span-4 text-left space-y-4">
              <div className="flex items-center gap-2">
                <div className="bg-orange-500 text-white p-2 rounded-xl flex items-center justify-center">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white">
                  Bite<span className="text-orange-500 font-extrabold">Swift</span>
                </span>
              </div>
              <p className="text-sm text-slate-400 font-normal leading-relaxed max-w-xs">
                Delicious food from the city's finest restaurants, delivered to your doorstep with cutting-edge courier dispatch logistics.
              </p>
            </div>

            {/* Quick Links */}
            <div className="col-span-1 md:col-span-2 text-left space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Services</h4>
              <ul className="space-y-2 text-sm font-medium">
                <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">Delivery Options</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">Partner with Us</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">Enterprise Accounts</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">BiteSwift Rewards</a></li>
              </ul>
            </div>

            {/* Support */}
            <div className="col-span-1 md:col-span-2 text-left space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Support</h4>
              <ul className="space-y-2 text-sm font-medium">
                <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">Help Center</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">FAQ Directory</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">Refund Policy</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">Contact Support</a></li>
              </ul>
            </div>

            {/* Newsletter sign-up */}
            <div className="col-span-2 md:col-span-4 text-left space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Subscribe to our newsletter</h4>
              <p className="text-xs text-slate-400 font-medium">
                Get monthly discount vouchers and discover trending local eateries.
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="bg-slate-800 border border-slate-700/60 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 w-full font-medium"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-xs shadow-md shadow-orange-500/20 transition-all duration-200 whitespace-nowrap"
                >
                  Join List
                </button>
              </form>
            </div>
          </div>

          {/* Sub-footer */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold text-slate-500">
            <p>&copy; {new Date().getFullYear()} BiteSwift Technologies Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-slate-300 transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300 transition-colors duration-200">Terms of Use</a>
              <a href="#" className="hover:text-slate-300 transition-colors duration-200">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
