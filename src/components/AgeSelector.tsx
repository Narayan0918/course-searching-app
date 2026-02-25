import React, { useState } from "react";

const ages = [
  "1-2",
  "2-3",
  "3-4",
  "4-5",
  "5-6",
  "6-7",
  "7-8",
  "8-9",
  "9-10",
  "10-11",
  "11-12",
  "12-13",
  "13-14",
  "14-15",
  "15-16",
  "16-17",
  "17-18",
  "18-19",
  "19-20",
];

export default function AgeSelector() {
  const [selectedAge, setSelectedAge] = useState<string>("1-2");

  return (
    <section className="py-16 px-8 flex flex-col items-center bg-purple-50/50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-b from-white to-transparent"></div>

      <div className="text-center mb-10 z-10">
        <h2 className="text-4xl font-bold text-gray-900 mb-3 flex items-center justify-center gap-3">
          How Old Are You? <span className="text-4xl">🎯</span>
        </h2>
        <p className="text-gray-600 text-lg">
          Pick your age and find the perfect courses just for you! ✨
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 max-w-6xl z-10">
        {ages.map((age) => (
          <button
            key={age}
            onClick={() => setSelectedAge(age)}
            className={`px-5 py-2 rounded-xl border-2 font-medium transition-all duration-300 transform hover:-translate-y-1 ${
              selectedAge === age
                ? "border-yellow-400 bg-yellow-400 text-gray-900 shadow-md shadow-yellow-400/20"
                : "border-teal-400 text-teal-700 bg-white hover:border-yellow-400 hover:bg-yellow-50 hover:text-yellow-700 hover:shadow-md"
            }`}
          >
            <div className="text-center">
              <div className="text-lg leading-tight">{age}</div>
              <div className="text-xs font-normal opacity-80">Years</div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
