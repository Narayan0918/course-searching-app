import React from 'react';

export default function Header() {
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-white sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-12">
        <div className="text-3xl font-bold tracking-tight text-gray-900"><a href="/">KidLearn</a></div>
        <nav>
          <a href="#" className="text-purple-700 font-semibold border-b-2 border-purple-700 pb-1 text-sm uppercase tracking-wide">Course</a>
        </nav>
      </div>
      <div className="flex items-center gap-6">
        <button className="text-gray-700 font-medium hover:text-purple-700 transition-colors text-sm hover:cursor-pointer">Login</button>
        <button className="bg-purple-700 text-white px-6 py-2.5 rounded-full font-medium hover:bg-purple-800 transition-colors text-sm shadow-md shadow-purple-700/20 hover:cursor-pointer">
          Register for free
        </button>
      </div>
    </header>
  );
}
