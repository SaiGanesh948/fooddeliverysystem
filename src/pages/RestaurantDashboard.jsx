import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  ShoppingBag, 
  LogOut, 
  Bell, 
  TrendingUp, 
  DollarSign, 
  ShoppingBag as OrderIcon, 
  Users, 
  Star,
  Check,
  Clock,
  ChevronRight,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Plus
} from 'lucide-react';

const RestaurantDashboard = () => {
  const { user, logout } = useAuth();
  
  // Mock incoming orders state
  const [orders, setOrders] = useState([
    {
      id: 'BS-8721',
      customer: 'Alex Johnson',
      address: 'Apt 4B, 55 Maple St.',
      items: '2x Cheese Explosion Burger, 1x Large Fries',
      total: '$31.48',
      time: '5 min ago',
      status: 'pending' // pending -> preparing -> ready -> dispatched
    },
    {
      id: 'BS-8722',
      customer: 'Sarah Connor',
      address: '742 Evergreen Terrace',
      items: '1x Truffle Mushroom Pizza, 1x Garlic Bread',
      total: '$24.50',
      time: '12 min ago',
      status: 'preparing'
    },
    {
      id: 'BS-8723',
      customer: 'Bruce Wayne',
      address: 'Wayne Manor, Bristol',
      items: '3x Salmon Sashimi Platter, 2x Miso Soup',
      total: '$82.00',
      time: '20 min ago',
      status: 'ready'
    }
  ]);

  // Mock menu items state
  const [menuItems, setMenuItems] = useState([
    { id: 1, name: 'Cheese Explosion Burger', price: '$12.99', category: 'Main', available: true },
    { id: 2, name: 'Truffle Mushroom Pizza', price: '$18.50', category: 'Main', available: true },
    { id: 3, name: 'Crispy Golden Fries', price: '$4.50', category: 'Sides', available: true },
    { id: 4, name: 'Craft Ginger Beer', price: '$3.50', category: 'Drinks', available: false },
    { id: 5, name: 'Double Choco Lava Cake', price: '$7.00', category: 'Dessert', available: true }
  ]);

  const [activeSubTab, setActiveSubTab] = useState('orders'); // orders / menu / performance

  // Simulate updating order status
  const handleUpdateStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  // Toggle menu item availability
  const handleToggleAvailable = (itemId) => {
    setMenuItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, available: !item.available } : item
    ));
  };

  // Status badge style helper
  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="px-2.5 py-1 bg-amber-50 border border-amber-100 text-amber-700 rounded-lg text-xs font-bold uppercase tracking-wider">New</span>;
      case 'preparing':
        return <span className="px-2.5 py-1 bg-blue-50 border border-blue-100 text-blue-700 rounded-lg text-xs font-bold uppercase tracking-wider animate-pulse">Preparing</span>;
      case 'ready':
        return <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-lg text-xs font-bold uppercase tracking-wider">Food Ready</span>;
      case 'dispatched':
        return <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-500 rounded-lg text-xs font-bold uppercase tracking-wider">Dispatched</span>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 glass border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-slate-900 text-white p-2.5 rounded-2xl shadow-md flex items-center justify-center">
                <ShoppingBag className="h-5 w-5 text-orange-500" />
              </div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-slate-800 bg-clip-text text-transparent">
                Bite<span className="text-orange-500 font-black">Swift</span>
              </span>
              <span className="text-[10px] font-extrabold text-white bg-slate-900 px-2.5 py-1 rounded-full uppercase tracking-wider hidden sm:inline-block">
                Merchant
              </span>
            </div>

            {/* Right utilities */}
            <div className="flex items-center gap-4">
              {/* Notification icon */}
              <button className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-all duration-200 relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500"></span>
              </button>

              {/* User profile dropdown (Mock) */}
              <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
                <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-extrabold text-sm shadow-md">
                  {user?.name ? user.name.split(' ').map(n=>n[0]).join('').toUpperCase() : 'M'}
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-xs font-extrabold text-slate-800 leading-none">{user?.name || 'Chef Partner'}</p>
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
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-xl mb-8 border border-slate-800">
          <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-orange-500/10 rounded-full blur-3xl transform translate-x-1/4 -translate-y-1/4 pointer-events-none"></div>
          <div className="relative z-10 max-w-xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-orange-500/20 text-orange-400 text-xs font-bold">
              <Sparkles className="h-4 w-4" /> Partner Portal active
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none text-white">
              Manage Your Business
            </h1>
            <p className="text-sm md:text-base text-slate-400 font-medium">
              Accept incoming orders, track preparation milestones, configure menu items availability, and monitor performance analytics.
            </p>
          </div>
        </div>

        {/* Stats Metrics Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {/* Revenue */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Today's Revenue</span>
              <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">$1,452.80</span>
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md mt-1.5">
                <TrendingUp className="h-3 w-3" /> +12% vs yesterday
              </span>
            </div>
            <div className="p-4 bg-emerald-50 text-emerald-500 rounded-2xl">
              <DollarSign className="h-6 w-6" />
            </div>
          </div>

          {/* Active Orders */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Active Orders</span>
              <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">
                {orders.filter(o => o.status !== 'dispatched').length} pending
              </span>
              <span className="text-[10px] font-bold text-slate-400 mt-1.5 block">Avg prep time: 18m</span>
            </div>
            <div className="p-4 bg-orange-50 text-orange-500 rounded-2xl">
              <OrderIcon className="h-6 w-6" />
            </div>
          </div>

          {/* Customers */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Customers</span>
              <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">348 unique</span>
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md mt-1.5">
                <TrendingUp className="h-3 w-3" /> +4.2% weekly
              </span>
            </div>
            <div className="p-4 bg-blue-50 text-blue-500 rounded-2xl">
              <Users className="h-6 w-6" />
            </div>
          </div>

          {/* Rating */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Store Rating</span>
              <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">4.9 Stars</span>
              <span className="text-[10px] font-bold text-slate-400 mt-1.5 block">Based on 142 reviews</span>
            </div>
            <div className="p-4 bg-amber-50 text-amber-500 rounded-2xl">
              <Star className="h-6 w-6 fill-amber-500" />
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="border-b border-slate-200 mb-8 flex gap-6">
          <button
            onClick={() => setActiveSubTab('orders')}
            className={`pb-4 text-sm font-bold border-b-2 transition-all duration-200 cursor-pointer ${activeSubTab === 'orders' ? 'border-orange-500 text-orange-500' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            Orders Workspace ({orders.filter(o => o.status !== 'dispatched').length})
          </button>
          <button
            onClick={() => setActiveSubTab('menu')}
            className={`pb-4 text-sm font-bold border-b-2 transition-all duration-200 cursor-pointer ${activeSubTab === 'menu' ? 'border-orange-500 text-orange-500' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            Menu Stock Config ({menuItems.length})
          </button>
        </div>

        {/* Tab Contents */}
        {activeSubTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-950">Active Orders Pipeline</h2>
              <span className="text-xs text-slate-400 font-semibold">Simulated kitchen status controls</span>
            </div>

            {orders.length > 0 ? (
              <div className="grid gap-6">
                {orders.map((order) => (
                  <div 
                    key={order.id} 
                    className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow duration-200 text-left"
                  >
                    {/* Order Details */}
                    <div className="space-y-2 flex-grow">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-black text-slate-900">{order.id}</span>
                        {getStatusBadge(order.status)}
                        <span className="text-xs text-slate-400 font-bold flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {order.time}
                        </span>
                      </div>
                      
                      <p className="text-base font-extrabold text-slate-800 leading-tight">
                        {order.items}
                      </p>
                      
                      <div className="text-xs font-semibold text-slate-500 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <span>Customer: <strong className="text-slate-700">{order.customer}</strong></span>
                        <span className="hidden sm:inline text-slate-300">|</span>
                        <span>Dest: <strong className="text-slate-700">{order.address}</strong></span>
                      </div>
                    </div>

                    {/* Actions and Cost */}
                    <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Earnings</span>
                        <span className="text-xl font-extrabold text-slate-900 block">{order.total}</span>
                      </div>

                      {/* Dynamic Workflow Actions */}
                      <div className="flex gap-2">
                        {order.status === 'pending' && (
                          <button
                            onClick={() => handleUpdateStatus(order.id, 'preparing')}
                            className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold transition-all duration-200 shadow-md shadow-orange-500/10 cursor-pointer"
                          >
                            Accept & Prep
                          </button>
                        )}
                        {order.status === 'preparing' && (
                          <button
                            onClick={() => handleUpdateStatus(order.id, 'ready')}
                            className="px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all duration-200 shadow-md shadow-blue-500/10 cursor-pointer"
                          >
                            Mark Prepared
                          </button>
                        )}
                        {order.status === 'ready' && (
                          <button
                            onClick={() => handleUpdateStatus(order.id, 'dispatched')}
                            className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all duration-200 shadow-md shadow-emerald-500/10 cursor-pointer flex items-center gap-1"
                          >
                            <Check className="h-4 w-4" /> Dispatch Rider
                          </button>
                        )}
                        {order.status === 'dispatched' && (
                          <span className="text-xs text-slate-400 font-bold bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
                            Completed & Dispatched
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-200/60 p-6">
                <p className="text-slate-500 font-medium">No incoming orders at this time.</p>
              </div>
            )}
          </div>
        )}

        {activeSubTab === 'menu' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-slate-950">Manage Menu Offerings</h2>
                <p className="text-xs text-slate-400 font-bold mt-0.5">Toggle availability status to show in customer menu</p>
              </div>
              <button
                onClick={() => alert('Add menu item form simulation')}
                className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="h-4 w-4" /> Add Item
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200/60 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/70 border-b border-slate-200/80 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      <th className="p-5">Name</th>
                      <th className="p-5">Category</th>
                      <th className="p-5">Price</th>
                      <th className="p-5">Status</th>
                      <th className="p-5 text-right">Action Toggle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm font-semibold text-slate-700">
                    {menuItems.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-55/20 transition-colors duration-150">
                        <td className="p-5 font-bold text-slate-950">{item.name}</td>
                        <td className="p-5">
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-md text-[10px] uppercase font-bold">
                            {item.category}
                          </span>
                        </td>
                        <td className="p-5 text-slate-900 font-extrabold">{item.price}</td>
                        <td className="p-5">
                          {item.available ? (
                            <span className="inline-flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md text-xs">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-red-500 bg-red-50 px-2 py-0.5 rounded-md text-xs">
                              <span className="h-1.5 w-1.5 rounded-full bg-red-400"></span> Sold Out
                            </span>
                          )}
                        </td>
                        <td className="p-5 text-right">
                          <button
                            onClick={() => handleToggleAvailable(item.id)}
                            className="text-slate-400 hover:text-slate-900 focus:outline-none transition-colors duration-150 cursor-pointer"
                          >
                            {item.available ? (
                              <ToggleRight className="h-7 w-7 text-orange-500" />
                            ) : (
                              <ToggleLeft className="h-7 w-7 text-slate-300" />
                            )}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mini Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 text-center text-xs font-semibold text-slate-600">
        <p>&copy; {new Date().getFullYear()} BiteSwift Technologies Inc. Restaurant Partner Panel.</p>
      </footer>
    </div>
  );
};

export default RestaurantDashboard;
