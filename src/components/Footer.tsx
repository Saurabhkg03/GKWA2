import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, Tv, Camera, MapPin } from "lucide-react";
import { BusinessInfo, Courses } from "@/data";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-gray-300 py-12" id="contact">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">
            GK WEALTH <span className="text-[#eab308]">ADVISORZ</span>
          </h3>
          <p className="mb-6 leading-relaxed">
            {BusinessInfo.bio}
          </p>
          <div className="flex gap-4">
            <a href={BusinessInfo.socials.youtube} target="_blank" rel="noreferrer" className="bg-gray-800 p-2 rounded-full hover:bg-[#eab308] hover:text-[#0f172a] transition-colors">
              <Tv size={20} />
            </a>
            <a href={BusinessInfo.socials.instagram} target="_blank" rel="noreferrer" className="bg-gray-800 p-2 rounded-full hover:bg-[#eab308] hover:text-[#0f172a] transition-colors">
              <Camera size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-[#eab308] transition-colors">Home</Link></li>
            <li><Link href="/#about" className="hover:text-[#eab308] transition-colors">About Us</Link></li>
            {Courses.slice(0, 4).map(course => (
              <li key={course.slug}>
                <Link href={`/courses/${course.slug}`} className="hover:text-[#eab308] transition-colors line-clamp-1">
                  {course.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Contact Details</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Phone className="text-[#eab308] shrink-0 mt-1" size={20} />
              <div>
                <p className="font-medium text-white">Call Us</p>
                <p>{BusinessInfo.contact}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle className="text-[#eab308] shrink-0 mt-1" size={20} />
              <div>
                <p className="font-medium text-white">WhatsApp Support</p>
                <p>{BusinessInfo.whatsapp}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 pt-8 border-t border-gray-800 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} GK Wealth Advisorz. All rights reserved.</p>
      </div>
    </footer>
  );
}
