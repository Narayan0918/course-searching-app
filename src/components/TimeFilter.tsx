import React from 'react';
import { Sun, Sunset, Moon, MoonStar } from 'lucide-react';

interface TimeFilterProps {
  activeTime: string;
  setActiveTime: (time: string) => void;
}

const times = [
  { id: 'morning', title: 'Morning classes', time: '8am - 12pm', icon: Sun, color: 'blue' },
  { id: 'afternoon', title: 'Afternoon classes', time: '12pm - 4pm', icon: Sunset, color: 'yellow' },
  { id: 'evening', title: 'Evening classes', time: '4pm - 8pm', icon: Moon, color: 'orange' },
  { id: 'late', title: 'Late evening classes', time: '8pm - 11pm', icon: MoonStar, color: 'purple' },
];

export default function TimeFilter({ activeTime, setActiveTime }: TimeFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-6 mb-12">
      {times.map((t) => {
        const Icon = t.icon;
        const isActive = activeTime === t.id;
        
        let activeClasses = '';
        if (isActive) {
          if (t.id === 'morning') activeClasses = 'border-blue-400 bg-blue-50 text-blue-900 shadow-lg shadow-blue-500/20';
          if (t.id === 'afternoon') activeClasses = 'border-yellow-400 bg-yellow-100 text-yellow-900 shadow-lg shadow-yellow-500/20';
          if (t.id === 'evening') activeClasses = 'border-orange-400 bg-orange-100 text-orange-900 shadow-lg shadow-orange-500/20';
          if (t.id === 'late') activeClasses = 'border-purple-400 bg-purple-100 text-purple-900 shadow-lg shadow-purple-500/20';
        } else {
          activeClasses = 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:shadow-md';
        }

        return (
          <button 
            key={t.id}
            onClick={() => setActiveTime(t.id)}
            className={`flex items-center justify-between p-5 rounded-3xl border-2 w-72 transition-all duration-300 transform ${isActive ? '-translate-y-1' : 'hover:-translate-y-1'} ${activeClasses}`}
          >
            <div className="text-left">
              <div className={`font-semibold text-lg ${isActive ? '' : 'text-gray-800'}`}>{t.title}</div>
              <div className={`text-sm mt-1 ${isActive ? 'opacity-80' : 'text-gray-500'}`}>{t.time}</div>
            </div>
            <Icon className={`w-10 h-10 ${isActive ? '' : 'text-gray-400'}`} strokeWidth={1.5} />
          </button>
        );
      })}
    </div>
  );
}
