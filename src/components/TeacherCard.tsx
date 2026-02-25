import React from 'react';

interface TeacherCardProps {
  image: string;
  name: string;
  qualifications: string;
  students: string;
  subject: string;
}

export default function TeacherCard({ image, name, qualifications, students, subject }: TeacherCardProps) {
  return (
    <div className="flex flex-col items-center text-center group cursor-pointer w-48">
      <div className="w-36 h-36 rounded-full overflow-hidden mb-5 border-4 border-white shadow-xl group-hover:border-purple-200 transition-colors duration-300 relative">
        <div className="absolute inset-0 bg-purple-900/10 group-hover:bg-transparent transition-colors z-10"></div>
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out" 
        />
      </div>
      <h3 className="font-bold text-gray-900 text-xl mb-1 group-hover:text-purple-700 transition-colors">{name}</h3>
      <p className="text-xs text-gray-500 mb-1 font-medium">{qualifications}</p>
      <p className="text-xs text-gray-400 mb-4">{students} Students</p>
      <span className="text-xs font-semibold px-4 py-1.5 bg-gray-100 text-gray-700 rounded-full group-hover:bg-purple-100 group-hover:text-purple-700 transition-colors shadow-sm">
        {subject}
      </span>
    </div>
  );
}
