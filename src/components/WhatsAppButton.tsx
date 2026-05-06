import React from "react";
import { MessageCircle } from "lucide-react";
import { BusinessInfo } from "@/data";

interface WhatsAppButtonProps {
  courseName?: string;
  label?: string;
  className?: string;
}

export default function WhatsAppButton({ courseName, label = "Consult Now", className = "" }: WhatsAppButtonProps) {
  const baseMessage = "Hi GK Wealth Advisorz, ";
  const defaultMessage = `${baseMessage}I would like to know more about your services.`;
  const courseMessage = courseName
    ? `${baseMessage}I am interested in enrolling in the ${courseName} course. Please share the details.`
    : defaultMessage;

  const encodedMessage = encodeURIComponent(courseMessage);
  const whatsappUrl = `https://wa.me/91${BusinessInfo.whatsapp}?text=${encodedMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#eab308] hover:bg-[#ca8a04] text-[#0f172a] font-semibold rounded-lg transition-colors duration-200 ${className}`}
    >
      <MessageCircle size={20} />
      <span>{label}</span>
    </a>
  );
}
