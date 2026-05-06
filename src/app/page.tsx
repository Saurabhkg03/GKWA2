import React from "react";
import Link from "next/link";
import { Users, Video, Lightbulb, TrendingUp } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import { BusinessInfo, Courses } from "@/data";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#0f172a] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        {/* Abstract decorative shapes */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#eab308] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              TOGETHER, WE CAN MAKE INDIVIDUAL TRADERS & HELP INDIA GROW FINANCIALLY INDEPENDENT.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg">
              Master Technical Analysis, Price Action, and Derivatives with expert guidance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="#courses"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#eab308] hover:bg-[#ca8a04] text-[#0f172a] font-semibold rounded-lg transition-colors duration-200"
              >
                Explore Courses
              </Link>
              <WhatsAppButton label="Talk to an Expert" className="bg-white text-[#0f172a] hover:bg-gray-100" />
            </div>
          </div>
          
          <div className="hidden md:flex justify-center relative">
            <div className="w-full max-w-md aspect-square bg-linear-to-tr from-[#eab308]/20 to-transparent rounded-full absolute -z-10 transform translate-x-4 translate-y-4"></div>
            {/* Using a placeholder for the mentor image */}
            <img 
              src="https://images.unsplash.com/photo-1590650153855-d9e808231d41?q=80&w=800&auto=format&fit=crop" 
              alt="Trading Mentor" 
              className="rounded-2xl shadow-2xl object-cover h-[500px] w-full"
            />
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white">
        <div className="mx-auto px-4 md:px-8 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-6">About Us</h2>
          <div className="w-24 h-1 bg-[#eab308] mx-auto mb-8 rounded-full"></div>
          <p className="text-lg text-gray-700 leading-relaxed">
            {BusinessInfo.bio}
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mt-4">
            We bridge the gap between institutional trading logic and retail execution, empowering you with the strategies needed to navigate the markets confidently.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 text-[#0f172a]">
                <Users size={32} />
              </div>
              <h3 className="text-3xl font-bold text-[#0f172a] mb-2">1000+</h3>
              <p className="text-gray-600 font-medium">Students</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 text-[#0f172a]">
                <Video size={32} />
              </div>
              <h3 className="text-3xl font-bold text-[#0f172a] mb-2">50+</h3>
              <p className="text-gray-600 font-medium">Live Sessions</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 text-[#0f172a]">
                <Lightbulb size={32} />
              </div>
              <h3 className="text-3xl font-bold text-[#0f172a] mb-2">20+</h3>
              <p className="text-gray-600 font-medium">Proven Strategies</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 text-[#0f172a]">
                <TrendingUp size={32} />
              </div>
              <h3 className="text-3xl font-bold text-[#0f172a] mb-2">95%</h3>
              <p className="text-gray-600 font-medium">Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-4">Our Premium Courses</h2>
            <div className="w-24 h-1 bg-[#eab308] mx-auto mb-6 rounded-full"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From foundational concepts to institutional edge strategies, our comprehensive programs are designed to transform you into a consistently profitable trader.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Courses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-[#eab308]">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-6">Ready to Start Your Trading Journey?</h2>
          <p className="text-[#0f172a]/80 text-lg mb-8">
            Join thousands of successful students and master the art of trading today.
          </p>
          <WhatsAppButton label="Contact Us on WhatsApp" className="bg-[#0f172a] text-white hover:bg-gray-800" />
        </div>
      </section>
    </div>
  );
}
