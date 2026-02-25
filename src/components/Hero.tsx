import React from 'react';
import { Search, Star, Users, Smile } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-linear-to-r from-purple-900 via-purple-800 to-purple-900 text-white py-24 px-8 overflow-hidden flex flex-col items-center text-center">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-fuchsia-500/20 rounded-full blur-3xl"></div>
      
      {/* Floating Badges */}
      <div className="absolute top-16 left-1/4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 items-center gap-3 shadow-xl transform -rotate-6 hidden lg:flex">
        <div className="bg-purple-500 p-2 rounded-full">
          <Star className="w-5 h-5 text-white" />
        </div>
        <div className="text-left">
          <div className="font-bold text-lg leading-tight">500+</div>
          <div className="text-xs text-purple-200">Courses</div>
        </div>
      </div>

      <div className="absolute top-32 right-1/5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 items-center gap-3 shadow-xl transform rotate-3 hidden lg:flex">
        <div className="bg-fuchsia-500 p-2 rounded-full">
          <Smile className="w-5 h-5 text-white" />
        </div>
        <div className="text-left">
          <div className="font-bold text-lg leading-tight">10k+</div>
          <div className="text-xs text-purple-200">Happy kids</div>
        </div>
      </div>

      <div className="absolute bottom-44 left-1/3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 items-center gap-3 shadow-xl transform rotate-6 hidden lg:flex">
        <div className="bg-yellow-500 p-2 rounded-full">
          <Star className="w-5 h-5 text-white fill-white" />
        </div>
        <div className="text-left">
          <div className="font-bold text-lg leading-tight">4.9</div>
          <div className="text-xs text-purple-200">Rating</div>
        </div>
      </div>

      {/* Main Content */}
      <h1 className="text-5xl md:text-6xl font-bold mb-6 z-10 leading-tight">
        Learn a New Skill<br/>
        <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-300 to-yellow-500">
          Everyday, Anytime, and Anywhere.
        </span>
      </h1>
      
      <div className="relative w-full max-w-2xl mt-8 z-10">
        <div className="flex items-center bg-white rounded-full p-2 shadow-2xl">
          <Search className="text-gray-400 ml-4 w-6 h-6" />
          <input 
            type="text" 
            placeholder="What do you want to learn today?" 
            className="flex-1 bg-transparent border-none outline-none text-gray-800 px-4 py-3 text-lg placeholder:text-gray-400"
          />
          <button className="bg-purple-700 text-white px-8 py-3 rounded-full font-medium hover:bg-purple-800 transition-colors shadow-md shadow-purple-700/30 hover:cursor-pointer">
            Search
          </button>
        </div>
      </div>
    </section>
  );
}
