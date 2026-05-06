import React from "react";
import Link from "next/link";
import { Clock, IndianRupee } from "lucide-react";
import { Course } from "@/data";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
      {/* Thumbnail */}
      <div className="h-48 w-full relative overflow-hidden group">
        <img 
          src={course.image} 
          alt={course.title} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-[#0f172a]/10 group-hover:bg-transparent transition-colors duration-500"></div>
      </div>

      <div className="p-6 flex flex-col grow">
        <h4 className="text-lg font-bold text-[#0f172a] mb-2 line-clamp-2 min-h-14">
          {course.title}
        </h4>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 grow">
          {course.description}
        </p>

        <div className="space-y-2 border-t border-gray-100 pt-4 mt-auto">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Clock size={16} className="text-[#eab308]" />
            <span className="line-clamp-1" title={course.duration}>{course.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
            <IndianRupee size={16} className="text-[#eab308]" />
            <span>{course.price}</span>
          </div>
        </div>

        <Link 
          href={`/courses/${course.slug}`}
          className="mt-6 w-full text-center block py-2.5 bg-gray-50 border border-gray-200 text-[#0f172a] font-medium rounded-lg hover:bg-[#0f172a] hover:text-white transition-colors duration-200"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
