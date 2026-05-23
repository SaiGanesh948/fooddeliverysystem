import React from 'react';
import { Star, Clock, Heart, Award } from 'lucide-react';

const RestaurantCard = ({ restaurant, onViewMenu }) => {
  const {
    name,
    cuisine,
    image,
    rating,
    deliveryTime,
    minOrder,
    isPromo,
    promoText
  } = restaurant;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col text-left group relative">
      
      {/* Favorite Heart Toggler & Promos */}
      <div className="absolute top-4 right-4 z-10">
        <button className="p-2.5 bg-white/90 backdrop-blur-md hover:bg-white text-slate-400 hover:text-red-500 rounded-full shadow-sm hover:scale-105 transition-all duration-200 focus:outline-none">
          <Heart className="h-4 w-4" />
        </button>
      </div>

      {isPromo && (
        <div className="absolute top-4 left-4 z-10 bg-orange-500 text-white px-3 py-1 rounded-xl text-xs font-bold shadow-md shadow-orange-500/10 flex items-center gap-1.5 animate-pulse">
          <Award className="h-3.5 w-3.5" />
          {promoText}
        </div>
      )}

      {/* Card Image */}
      <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={`${name} restaurant`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent pointer-events-none"></div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        
        {/* Name and Cuisine */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-2 py-0.5 rounded-md">
              {cuisine}
            </span>
            <div className="flex items-center gap-1 text-amber-500 text-xs font-extrabold bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-100/50">
              <Star className="h-3 w-3 fill-current" />
              {rating.toFixed(1)}
            </div>
          </div>
          
          <h4 className="text-lg font-bold text-slate-900 line-clamp-1 group-hover:text-orange-500 transition-colors duration-200 mt-1">
            {name}
          </h4>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mt-5 pt-3.5 border-t border-slate-100">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4 text-slate-400" />
            <span>{deliveryTime}</span>
          </div>

          <div className="flex items-center gap-1">
            <span>Min. Order {minOrder}</span>
          </div>
        </div>

        {/* View Menu CTA Button */}
        <button
          onClick={() => onViewMenu(restaurant)}
          className="w-full mt-4 py-3 bg-slate-50 hover:bg-orange-500 text-slate-700 hover:text-white rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5"
        >
          View Menu
        </button>
      </div>
    </div>
  );
};

export default RestaurantCard;
