import React, { useRef } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface CourseCarouselProps {
  children: React.ReactNode;
}

export default function CourseCarousel({ children }: CourseCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 352;
      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <div className="relative group">
      <div
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto pb-8 snap-x hide-scrollbar px-4 -mx-4"
      >
        {children}
      </div>

      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-white rounded-full p-4 shadow-xl border border-gray-100 text-gray-600 hover:text-purple-700 hover:scale-110 transition-all z-10 hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-white rounded-full p-4 shadow-xl border border-gray-100 text-gray-600 hover:text-purple-700 hover:scale-110 transition-all z-10 hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100"
      >
        <ArrowRight className="w-6 h-6" />
      </button>
    </div>
  );
}
