import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, Tv, Camera } from "lucide-react";
import { BusinessInfo } from "@/data";
import WhatsAppButton from "./WhatsAppButton";

export default function Navbar() {
  return (
    <header className="w-full flex flex-col z-50 sticky top-0 bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-[#0f172a] text-white py-2 px-4 md:px-8 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Phone size={14} className="text-[#eab308]" />
              <span>{BusinessInfo.contact}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle size={14} className="text-[#eab308]" />
              <span>{BusinessInfo.whatsapp}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href={BusinessInfo.socials.telegram} target="_blank" rel="noreferrer" className="hover:text-[#eab308] transition-colors">Telegram</a>
            <a href={BusinessInfo.socials.youtube} target="_blank" rel="noreferrer" className="hover:text-[#eab308] transition-colors"><Tv size={16} /></a>
            <a href={BusinessInfo.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-[#eab308] transition-colors"><Camera size={16} /></a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-[#0f172a]">
          GK WEALTH <span className="text-[#eab308]">ADVISORZ</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <Link href="/" className="hover:text-[#eab308] transition-colors">Home</Link>
          <Link href="/#about" className="hover:text-[#eab308] transition-colors">About Us</Link>
          <Link href="/#courses" className="hover:text-[#eab308] transition-colors">Courses</Link>
          <Link href="/#contact" className="hover:text-[#eab308] transition-colors">Contact Us</Link>
        </nav>
        <div className="hidden sm:block">
          <WhatsAppButton label="Consult Now" className="px-4 py-2 text-sm" />
        </div>
      </div>
    </header>
  );
}
