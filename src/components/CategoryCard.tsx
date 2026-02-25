import React from 'react';

interface CategoryCardProps {
  title: string;
  icon: string;
  color: 'orange' | 'teal' | 'gray' | 'blue' | 'red';
  active?: boolean;
  onClick?: () => void;
}

export default function CategoryCard({ title, icon, color, active = false, onClick }: CategoryCardProps) {
  
  const colorMap = {
    orange: {
      active: 'border-orange-400 bg-orange-500 shadow-orange-500/30 text-white',
      inactive: 'border-gray-200 bg-white text-gray-700 hover:border-orange-300 hover:shadow-md'
    },
    teal: {
      active: 'border-teal-400 bg-teal-500 shadow-teal-500/30 text-white',
      inactive: 'border-gray-200 bg-white text-gray-700 hover:border-teal-300 hover:shadow-md'
    },
    gray: {
      active: 'border-gray-400 bg-gray-500 shadow-gray-500/30 text-white',
      inactive: 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:shadow-md'
    },
    blue: {
      active: 'border-blue-400 bg-blue-500 shadow-blue-500/30 text-white',
      inactive: 'border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:shadow-md'
    },
    red: {
      active: 'border-red-400 bg-red-500 shadow-red-500/30 text-white',
      inactive: 'border-gray-200 bg-white text-gray-700 hover:border-red-300 hover:shadow-md'
    }
  };

  const currentStyle = active ? colorMap[color].active : colorMap[color].inactive;

  return (
    <div 
      onClick={onClick}
      className={`relative flex items-center p-5 rounded-3xl border-2 cursor-pointer transition-all duration-300 group w-64 h-24 ${currentStyle} ${active ? 'shadow-xl transform -translate-y-1' : ''}`}
    >
      <span className={`font-bold text-base leading-tight w-1/2 ${active ? 'text-white' : 'text-gray-800 group-hover:text-gray-900'}`}>{title}</span>
      <div className="absolute right-4 -top-6 w-24 h-24 flex items-center justify-center">
        <img 
          src={icon} 
          alt={title} 
          className="w-full h-full object-contain drop-shadow-xl group-hover:scale-110 transition-transform duration-500 ease-out" 
        />
      </div>
    </div>
  );
}
