import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AgeSelector from "./components/AgeSelector";
import CourseCard from "./components/CourseCard";
import TeacherCard from "./components/TeacherCard";
import CategoryCard from "./components/CategoryCard";
import TimeFilter from "./components/TimeFilter";
import CourseCarousel from "./components/CourseCarousel";

const courses = [
  {
    id: 1,
    sellingFast: true,
    tags: ["English", "Intermediate", "4 classes"],
    title: "Summer robotics camp: fun projects with auto arduino, Tink...",
    teacher: "Daniel james",
    rating: 4.9,
    learners: "200+",
    age: "7-10",
    duration: "45",
    price: "299",
    image: "https://picsum.photos/seed/robotics1/400/300",
  },
  {
    id: 2,
    sellingFast: false,
    tags: ["English", "Intermediate", "4 classes"],
    title: "Summer robotics camp: fun projects with auto arduino, Tink...",
    teacher: "Daniel james",
    rating: 4.9,
    learners: "200+",
    age: "7-10",
    duration: "45",
    price: "299",
    image: "https://picsum.photos/seed/robotics2/400/300",
  },
  {
    id: 3,
    sellingFast: false,
    tags: ["English", "Intermediate", "4 classes"],
    title: "Summer robotics camp: fun projects with auto arduino, Tink...",
    teacher: "Daniel james",
    rating: 4.9,
    learners: "200+",
    age: "7-10",
    duration: "45",
    price: "299",
    image: "https://picsum.photos/seed/robotics3/400/300",
  },
  {
    id: 4,
    sellingFast: false,
    tags: ["English", "Intermediate", "4 classes"],
    title: "Summer robotics camp: fun projects with auto arduino, Tink...",
    teacher: "Daniel james",
    rating: 4.9,
    learners: "200+",
    age: "7-10",
    duration: "45",
    price: "299",
    image: "https://picsum.photos/seed/robotics4/400/300",
  },
];

const teachers = [
  {
    id: 1,
    name: "Andy Brew",
    qualifications: "M.Sc, B.Ed | 15+ Years",
    students: "1000+",
    subject: "Computer science",
    image: "https://picsum.photos/seed/teacher1/200/200",
  },
  {
    id: 2,
    name: "Andy Brew",
    qualifications: "M.Sc, B.Ed | 15+ Years",
    students: "1000+",
    subject: "English",
    image: "https://picsum.photos/seed/teacher2/200/200",
  },
  {
    id: 3,
    name: "Andy Brew",
    qualifications: "M.Sc, B.Ed | 15+ Years",
    students: "1000+",
    subject: "Early educator",
    image: "https://picsum.photos/seed/teacher3/200/200",
  },
  {
    id: 4,
    name: "Andy Brew",
    qualifications: "M.Sc, B.Ed | 15+ Years",
    students: "1000+",
    subject: "Coding",
    image: "https://picsum.photos/seed/teacher4/200/200",
  },
  {
    id: 5,
    name: "Andy Brew",
    qualifications: "M.Sc, B.Ed | 15+ Years",
    students: "1000+",
    subject: "Computer science",
    image: "https://picsum.photos/seed/teacher5/200/200",
  },
];

export default function App() {
  const [activeTime, setActiveTime] = useState("afternoon");
  const [activeCategory, setActiveCategory] = useState("Coding");

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-purple-200 selection:text-purple-900">
      <Header />
      <Hero />
      <AgeSelector />

      {/* New Launches */}
      <section className="py-20 px-8 max-w-7xl mx-auto relative">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3 flex items-center justify-center gap-3">
            New Launches <span className="text-yellow-400">⭐</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Our most loved courses that kids absolutely adore!
          </p>
        </div>

        <CourseCarousel>
          {courses.map((course) => (
            <div key={course.id} className="min-w-[320px] w-[320px] snap-start">
              <CourseCard {...course} />
            </div>
          ))}
        </CourseCarousel>
      </section>

      {/* Featured Courses */}
      <section className="py-20 px-8 max-w-7xl mx-auto bg-gray-50/50 rounded-[3rem] my-10 border border-gray-100/50">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3 flex items-center justify-center gap-3">
            Featured Courses <span className="text-yellow-400">⭐</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Our most loved courses that kids absolutely adore!
          </p>
        </div>

        <CourseCarousel>
          {courses.map((course) => (
            <div key={course.id} className="min-w-[320px] w-[320px] snap-start">
              <CourseCard {...course} />
            </div>
          ))}
        </CourseCarousel>
      </section>

      {/* Top Teachers */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-3">Learn from Top Teachers</h2>
          <p className="text-gray-600 text-lg"> Expert instructors who make learning fun and engaging for every child </p>
        </div>
        <div className="flex justify-center gap-16 flex-wrap">
          {teachers.map((teacher) => (
            <TeacherCard {...teacher} />
          ))}
        </div>
      </section>

      {/* Webinar */}
      <section className="py-20 px-8 max-w-7xl mx-auto relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 left-0 w-full flex justify-center items-center gap-4 opacity-20 pointer-events-none">
          <div className="w-1/3 h-px bg-purple-500"></div>
          <div className="w-2 h-2 rounded-full bg-purple-500"></div>
          <div className="w-1/3 h-px bg-purple-500"></div>
        </div>

        <div className="text-center mb-12 relative z-10">
          <h2 className="text-4xl font-bold mb-3 flex items-center justify-center gap-4">
            <span className="text-purple-500 text-2xl">◆</span>
            Webinar starting within 24 hrs
            <span className="text-purple-500 text-2xl">◆</span>
          </h2>
        </div>

        <CourseCarousel>
          {courses.map((course, i) => (
            <div key={course.id} className="min-w-[320px] w-[320px] snap-start">
              <CourseCard
                {...course}
                tags={[
                  "English",
                  `Starting at ${["4am", "7pm", "10am", "3pm"][i]}`,
                ]}
              />
            </div>
          ))}
        </CourseCarousel>
      </section>

      {/* Popular Categories */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-3">Popular Categories</h2>
          <p className="text-gray-600 text-lg">
            Pick what you love most! These categories have everything you need
            to learn something awesome ✨
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 mb-16 mt-10">
          <CategoryCard
            title="Coding"
            icon="https://picsum.photos/seed/cat1/100/100"
            color="orange"
            active={activeCategory === "Coding"}
            onClick={() => setActiveCategory("Coding")}
          />
          <CategoryCard
            title="Public speaking"
            icon="https://picsum.photos/seed/cat2/100/100"
            color="teal"
            active={activeCategory === "Public speaking"}
            onClick={() => setActiveCategory("Public speaking")}
          />
          <CategoryCard
            title="Chess"
            icon="https://picsum.photos/seed/cat3/100/100"
            color="gray"
            active={activeCategory === "Chess"}
            onClick={() => setActiveCategory("Chess")}
          />
          <CategoryCard
            title="Home work help"
            icon="https://picsum.photos/seed/cat4/100/100"
            color="blue"
            active={activeCategory === "Home work help"}
            onClick={() => setActiveCategory("Home work help")}
          />
          <CategoryCard
            title="App building"
            icon="https://picsum.photos/seed/cat5/100/100"
            color="red"
            active={activeCategory === "App building"}
            onClick={() => setActiveCategory("App building")}
          />
        </div>

        <CourseCarousel>
          {courses.map((course, i) => (
            <div key={course.id} className="min-w-[320px] w-[320px] snap-start">
              <CourseCard
                {...course}
                tags={
                  [
                    ["Coding", "Intermediate", "4 classes"],
                    ["Public speaking", "4 classes"],
                    ["Chess", "Intermediate"],
                    ["Home works help", "Intermediate"],
                  ][i]
                }
              />
            </div>
          ))}
        </CourseCarousel>
      </section>

      {/* Filter with Time */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-3">Filter with Time</h2>
          <p className="text-gray-600 text-lg">
            Choose the perfect time that fits your child's schedule
          </p>
        </div>

        <TimeFilter activeTime={activeTime} setActiveTime={setActiveTime} />

        <div className="flex justify-center gap-8 flex-wrap">
          {courses.slice(0, 2).map((course) => (
            <div key={course.id} className="w-full max-w-112.5">
              <CourseCard
                {...course}
                tags={["English", "Intermediate", "Morning class"]}
                title="Summer robotics camp: fun projects with auto arduino, Tinker cad coding and 3d printing"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
