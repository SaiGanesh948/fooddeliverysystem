import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import RestaurantCard from '../components/RestaurantCard';
import { 
  ShoppingBag, 
  Search, 
  MapPin, 
  ChevronDown, 
  LogOut, 
  ShoppingCart,
  User,
  SlidersHorizontal,
  Bell,
  UtensilsCrossed
} from 'lucide-react';

const CustomerDashboard = () => {
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [activeTab, setActiveTab] = useState('delivery');
  const [cartCount, setCartCount] = useState(0);

  // Mock restaurant data
  const mockRestaurants = [
    {
      id: 1,
      name: 'BurgerCraft Lab',
      cuisine: 'Burgers',
      rating: 4.9,
      deliveryTime: '15-20 min',
      minOrder: '$10',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
      isPromo: true,
      promoText: 'Buy 1 Get 1'
    },
    {
      id: 2,
      name: 'Pizzeria Bella',
      cuisine: 'Italian',
      rating: 4.8,
      deliveryTime: '20-25 min',
      minOrder: '$15',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
      isPromo: false,
      promoText: ''
    },
    {
      id: 3,
      name: 'Zen Sushi Lounge',
      cuisine: 'Japanese',
      rating: 4.9,
      deliveryTime: '25-30 min',
      minOrder: '$25',
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
      isPromo: true,
      promoText: 'Free Delivery'
    },
    {
      id: 4,
      name: 'Wok & Roll Bistro',
      cuisine: 'Asian',
      rating: 4.6,
      deliveryTime: '15-25 min',
      minOrder: '$12',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
      isPromo: false,
      promoText: ''
    },
    {
      id: 5,
      name: 'The Green Leaf',
      cuisine: 'Healthy',
      rating: 4.7,
      deliveryTime: '10-15 min',
      minOrder: '$10',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
      isPromo: false,
      promoText: ''
    },
    {
      id: 6,
      name: 'Sweet Obsessions',
      cuisine: 'Desserts',
      rating: 4.8,
      deliveryTime: '15-20 min',
      minOrder: '$8',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80',
      isPromo: true,
      promoText: '15% Off'
    }
  ];

  const cuisines = ['All', 'Burgers', 'Italian', 'Japanese', 'Asian', 'Healthy', 'Desserts'];

  // Filter restaurants
  const filteredRestaurants = mockRestaurants.filter((restaurant) => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCuisine = selectedCuisine === 'All' || restaurant.cuisine === selectedCuisine;
    return matchesSearch && matchesCuisine;
  });

  const handleViewMenu = (restaurant) => {
    // Simply increment cart count to show interaction
    setCartCount(prev => prev + 1);
    alert(`Opening menu for ${restaurant.name}! A dish has been added to your demo cart.`);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 glass border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-orange-500 text-white p-2.5 rounded-2xl shadow-md shadow-orange-500/20 flex items-center justify-center">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-slate-800 bg-clip-text text-transparent">
                Bite<span className="text-orange-500 font-black">Swift</span>
              </span>
              <span className="text-[10px] font-extrabold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full uppercase tracking-wider hidden sm:inline-block">
                Customer
              </span>
            </div>

            {/* Middle Address Indicator */}
            <div className="hidden md:flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200/80 rounded-full cursor-pointer transition-colors duration-200">
              <MapPin className="h-4 w-4 text-orange-500" />
              <span className="text-xs font-bold text-slate-700">Deliver to: 123 Foodie Lane, City Center</span>
              <ChevronDown className="h-3 w-3 text-slate-500" />
            </div>

            {/* Right utilities */}
            <div className="flex items-center gap-4">
              {/* Notification icon */}
              <button className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-all duration-200 relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-orange-500"></span>
              </button>

              {/* Shopping Cart */}
              <button className="p-2.5 bg-orange-50 hover:bg-orange-100 text-orange-600 rounded-xl transition-all duration-200 relative flex items-center justify-center">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 h-5 w-5 bg-orange-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border border-white animate-scale-up">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* User profile dropdown (Mock) */}
              <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
                <div className="h-10 w-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-extrabold text-sm shadow-md shadow-orange-500/15">
                  {user?.name ? user.name.split(' ').map(n=>n[0]).join('').toUpperCase() : 'U'}
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-xs font-extrabold text-slate-800 leading-none">{user?.name || 'Jane Doe'}</p>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5">{user?.email}</p>
                </div>
                <button
                  onClick={logout}
                  className="p-2 bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-500 rounded-xl transition-all duration-200 ml-1.5"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full text-left">
        
        {/* Banner with Title */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-xl mb-8">
          <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-white/10 rounded-full blur-3xl transform translate-x-1/4 -translate-y-1/4 pointer-events-none"></div>
          <div className="relative z-10 max-w-xl space-y-3">
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none text-white">
              Browse Local Flavors
            </h1>
            <p className="text-sm md:text-base text-orange-50/90 font-medium">
              Satisfy your cravings with premium dishes prepared by top-tier chefs in your area, delivered with lightning speed.
            </p>
          </div>
        </div>

        {/* Filter bar & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          {/* Search bar */}
          <div className="relative flex items-center bg-white p-1 rounded-2xl shadow-sm border border-slate-200 max-w-md w-full focus-within:border-orange-300 transition-colors duration-200">
            <div className="pl-3.5 text-slate-400">
              <Search className="h-5 w-5" />
            </div>
            <input
              type="text"
              placeholder="Search dishes or restaurants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-0 pl-2 pr-4 py-2.5 focus:outline-none focus:ring-0 text-sm font-semibold text-slate-700 placeholder:text-slate-400"
            />
          </div>

          {/* Type toggles: Delivery / Pickup */}
          <div className="flex bg-slate-200/60 p-1 rounded-xl self-start md:self-auto">
            <button
              onClick={() => setActiveTab('delivery')}
              className={`px-5 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${activeTab === 'delivery' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Delivery
            </button>
            <button
              onClick={() => setActiveTab('pickup')}
              className={`px-5 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${activeTab === 'pickup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Pickup
            </button>
          </div>
        </div>

        {/* Cuisine Filter Bubbles */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Cuisines</h3>
          </div>
          <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
            {cuisines.map((cuisine) => (
              <button
                key={cuisine}
                onClick={() => setSelectedCuisine(cuisine)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  selectedCuisine === cuisine
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                    : 'bg-white border border-slate-200/80 text-slate-600 hover:border-orange-200 hover:text-orange-500'
                }`}
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Title */}
        <div className="flex items-center gap-2 mb-6">
          <UtensilsCrossed className="h-5 w-5 text-orange-500" />
          <h2 className="text-xl font-bold text-slate-900">
            {selectedCuisine === 'All' ? 'All Restaurants' : `${selectedCuisine} Spots`} ({filteredRestaurants.length})
          </h2>
        </div>

        {/* Restaurants Grid */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onViewMenu={handleViewMenu}
              />
            ))}
          </div>
        ) : (
          /* Empty Search Result state */
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/60 p-8 space-y-4">
            <div className="mx-auto bg-slate-100 text-slate-400 p-4 rounded-full w-fit">
              <Search className="h-8 w-8" />
            </div>
            <h4 className="text-lg font-bold text-slate-950">No restaurants match your search</h4>
            <p className="text-slate-500 text-sm max-w-sm mx-auto font-medium">
              We couldn't find any results for "{searchQuery}". Try looking up "burgers", "sushi", or choosing a different cuisine tag above.
            </p>
          </div>
        )}
      </main>

      {/* Mini Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 text-center text-xs font-semibold text-slate-600">
        <p>&copy; {new Date().getFullYear()} BiteSwift Technologies Inc. Customer Panel.</p>
      </footer>
    </div>
  );
};

export default CustomerDashboard;
