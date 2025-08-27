import React from 'react';
import { Calendar } from 'lucide-react';

export default function StickyBookButton() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <button
      onClick={scrollToContact}
      className="fixed bottom-6 right-6 z-40 bg-rewd-red hover:bg-red-700 text-white font-bold py-4 px-6 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 group"
      data-testid="sticky-book-button"
      aria-label="Book Vincent for your event"
    >
      <div className="flex items-center gap-2">
        <Calendar className="w-5 h-5 group-hover:animate-bounce" />
        <span className="text-lg">Book me!</span>
      </div>
      
      {/* Subtle pulse animation ring */}
      <div className="absolute inset-0 bg-rewd-red rounded-full animate-slow-pulse"></div>
    </button>
  );
}