import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import rewdLogo from "@assets/Rewd logo_1755702000922.png";
import LanguageSwitcher from "./language-switcher";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, setLocation] = useLocation();

  const handleHashNavigation = (hash: string) => {
    // If we're not on the home page, navigate there first
    if (window.location.pathname !== '/') {
      setLocation('/');
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // Already on home page, just scroll
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-rewd-black/95 backdrop-blur-lg border-b border-white/20 z-50 shadow-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <img src={rewdLogo} alt="REWD Logo" className="h-8 w-auto cursor-pointer" data-testid="nav-logo" />
            </a>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <button onClick={() => handleHashNavigation('#about')} className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-about">About</button>
            <button onClick={() => handleHashNavigation('#portfolio')} className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-portfolio">Portfolio</button>
            <button onClick={() => handleHashNavigation('#performances')} className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-performances">Performances</button>
            <Link href="/videos" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-videos">Videos</Link>
            <Link href="/competitions" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-competitions">Competitions</Link>
            <Link href="/press-kit" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-press-kit">Press Kit</Link>
            <Link href="/booking" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-booking">Booking</Link>
            <button onClick={() => handleHashNavigation('#reviews')} className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-reviews">Reviews</button>
            <Link href="/merch" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-merch">Merch</Link>
          </div>
          
          <div className="hidden md:flex items-center">
            <LanguageSwitcher />
          </div>
          
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden text-rewd-white hover:text-rewd-red transition-all duration-300 drop-shadow-lg"
            style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-4" data-testid="mobile-menu">
            <button onClick={() => { handleHashNavigation('#about'); closeMobileMenu(); }} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-about">About</button>
            <button onClick={() => { handleHashNavigation('#portfolio'); closeMobileMenu(); }} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-portfolio">Portfolio</button>
            <button onClick={() => { handleHashNavigation('#performances'); closeMobileMenu(); }} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-performances">Performances</button>
            <Link href="/videos" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-videos">Videos</Link>
            <Link href="/competitions" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-competitions">Competitions</Link>
            <Link href="/press-kit" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-press-kit">Press Kit</Link>
            <Link href="/booking" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-booking">Booking</Link>
            <button onClick={() => { handleHashNavigation('#reviews'); closeMobileMenu(); }} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-reviews">Reviews</button>
            <Link href="/merch" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-merch">Merch</Link>
            <div className="pt-4 border-t border-white/20">
              <LanguageSwitcher />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
