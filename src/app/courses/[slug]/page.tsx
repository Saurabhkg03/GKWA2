import React from "react";
import { notFound } from "next/navigation";
import { Clock, IndianRupee, CheckCircle, ChevronRight, PlayCircle, BookOpen, GraduationCap } from "lucide-react";
import { Courses } from "@/data";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = Courses.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb & Hero Header */}
      <div className="bg-[#0f172a] text-white pt-10 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <nav className="flex text-sm text-gray-400 mb-6 items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link href="/#courses" className="hover:text-white transition-colors">Courses</Link>
            <ChevronRight size={14} />
            <span className="text-[#eab308]">{course.title}</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight max-w-4xl">{course.title}</h1>
          <p className="text-xl text-gray-300 max-w-3xl">{course.description}</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (Content) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Video / Image Placeholder */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 aspect-video flex flex-col items-center justify-center relative group cursor-pointer">
              <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-gray-900/20 transition-colors z-10"></div>
              <img 
                src={course.image} 
                alt={course.title} 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-2xl z-20 group-hover:scale-110 transition-transform">
                <PlayCircle size={40} className="text-[#0f172a] ml-1" />
              </div>
            </div>

            {/* Course Content Sections */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h2 className="text-2xl font-bold text-[#0f172a] mb-6 flex items-center gap-3">
                <BookOpen className="text-[#eab308]" />
                Course Syllabus
              </h2>
              <div className="space-y-6">
                {course.chapters.map((chapter, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-5 hover:border-[#eab308]/50 transition-colors bg-white shadow-sm">
                    <div className="flex gap-4 items-start mb-4">
                      <div className="w-8 h-8 rounded-full bg-[#0f172a] text-white flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <h3 className="text-lg font-bold text-[#0f172a] pt-1">{chapter.title.replace(/^\d+\.\s*/, '')}</h3>
                    </div>
                    {chapter.topics && chapter.topics.length > 0 && (
                      <ul className="pl-12 space-y-2">
                        {chapter.topics.map((topic, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#eab308] mt-1.5 shrink-0"></div>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Career Opportunities */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h2 className="text-2xl font-bold text-[#0f172a] mb-6 flex items-center gap-3">
                <GraduationCap className="text-[#eab308]" />
                What You Will Learn
              </h2>
              <ul className="grid sm:grid-cols-2 gap-4">
                {[
                  "Master market structure and price behavior",
                  "Identify high-probability trade setups",
                  "Implement professional risk management",
                  "Develop a solid trading psychology",
                  "Trade independently without relying on tips",
                  "Understand institutional order flow"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-green-500 shrink-0 mt-0.5" size={20} />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column (Sticky Sidebar) */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 sticky top-24">
              <h3 className="text-xl font-bold text-[#0f172a] border-b border-gray-100 pb-4 mb-6">Course Summary</h3>
              
              <div className="space-y-6 mb-8">
                <div>
                  <p className="text-gray-500 text-sm mb-1 uppercase font-semibold tracking-wider">Pricing</p>
                  <div className="flex items-center gap-2 text-3xl font-bold text-[#0f172a]">
                    {course.price !== "Contact for Pricing" && course.price !== "Contact for Details" && <IndianRupee size={28} className="text-[#eab308]" />}
                    <span>{course.price.replace('₹', '')}</span>
                  </div>
                </div>

                <div>
                  <p className="text-gray-500 text-sm mb-1 uppercase font-semibold tracking-wider">Duration & Support</p>
                  <div className="flex items-start gap-3 text-gray-800 font-medium">
                    <Clock size={20} className="text-[#0f172a] shrink-0 mt-0.5" />
                    <span>{course.duration}</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-4 mb-8 border border-blue-100">
                <p className="text-sm text-blue-800 font-medium text-center">
                  Enrollment is currently handled manually via WhatsApp to ensure personalized onboarding.
                </p>
              </div>

              <WhatsAppButton 
                courseName={course.title} 
                label="Enroll via WhatsApp" 
                className="w-full shadow-lg shadow-yellow-500/20 text-lg py-4" 
              />
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return Courses.map((course) => ({
    slug: course.slug,
  }));
}
