import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "wouter";
import rewdLogo from "@assets/Rewd logo_1755702000922.png";
import LanguageSwitcher from "./language-switcher";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
          <div className="flex items-center mr-8">
            <a href="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <img src={rewdLogo} alt="REWD Logo" className="h-8 w-auto cursor-pointer" data-testid="nav-logo" />
            </a>
          </div>
          
          <div className="hidden md:flex space-x-6">
            <a href="/#about" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-about">About</a>
            <a href="/#portfolio" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-portfolio">Portfolio</a>
            <a href="/#performances" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-performances">Performances</a>
            <Link href="/videos" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-videos">Videos</Link>
            <Link href="/competitions" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-competitions">Competitions</Link>
            <Link href="/press-kit" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-press-kit">Press Kit</Link>
            <Link href="/booking" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-booking">Booking</Link>
            <a href="/#reviews" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-reviews">Reviews</a>
            <Link href="/merch" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-merch">Merch</Link>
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
            <a href="/#about" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-about">About</a>
            <a href="/#portfolio" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-portfolio">Portfolio</a>
            <a href="/#performances" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-performances">Performances</a>
            <Link href="/videos" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-videos">Videos</Link>
            <Link href="/competitions" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-competitions">Competitions</Link>
            <Link href="/press-kit" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-press-kit">Press Kit</Link>
            <Link href="/booking" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-booking">Booking</Link>
            <a href="/#reviews" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-reviews">Reviews</a>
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
