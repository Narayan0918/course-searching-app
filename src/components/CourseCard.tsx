import React, { useState } from 'react';
import { Star, Clock, User, ShoppingCart, Heart } from 'lucide-react';

interface CourseCardProps {
  sellingFast?: boolean;
  tags?: string[];
  title: string;
  teacher: string;
  rating: number;
  learners: string;
  age: string;
  duration: string;
  price: string;
  image: string;
}

export default function CourseCard({ 
  sellingFast = false, 
  tags = [], 
  title, 
  teacher, 
  rating, 
  learners, 
  age, 
  duration, 
  price, 
  image 
}: CourseCardProps) {
  const [isFavourite, setIsFavourite] = useState(false);

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col h-full cursor-pointer">
      <div className="relative p-4 pb-0">
        {sellingFast && (
          <div className="absolute top-6 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-r-lg z-10 shadow-md flex items-center gap-1">
            Selling Fast
          </div>
        )}
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
          />
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setIsFavourite(!isFavourite);
            }}
            className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-colors shadow-sm"
          >
            <Heart className={`w-4 h-4 ${isFavourite ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          {tags.map((tag, idx) => (
            <span 
              key={idx} 
              className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${
                idx === 0 ? 'border-blue-200 text-blue-700 bg-blue-50' :
                idx === 1 ? 'border-orange-200 text-orange-700 bg-orange-50' :
                'border-green-200 text-green-700 bg-green-50'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
        
        <h3 className="font-bold text-gray-900 text-base leading-snug mb-3 line-clamp-2 group-hover:text-purple-700 transition-colors">
          {title}
        </h3>
        
        <div className="flex items-center gap-2 mb-4">
          <img src={`https://i.pravatar.cc/150?u=${teacher}`} alt={teacher} className="w-6 h-6 rounded-full border border-gray-200" />
          <span className="text-xs text-gray-600 font-medium truncate">By: {teacher}</span>
          <div className="flex items-center ml-auto text-xs text-gray-500 shrink-0">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400 mr-1" />
            <span className="font-medium text-gray-700">{rating}</span>
            <span className="mx-1 text-gray-300">|</span>
            <span>{learners} learners</span>
          </div>
        </div>
        
        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs font-medium text-gray-600">
            <div className="flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-gray-400" />
              {age} yrs
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              {duration}
            </div>
            <div className="flex items-center gap-1">
              <span className="text-gray-400 font-serif">₹</span>
              {price}
            </div>
          </div>
          <button className="p-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-purple-50 hover:text-purple-700 hover:border-purple-200 transition-colors group-hover:bg-purple-700 group-hover:text-white group-hover:border-purple-700">
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
