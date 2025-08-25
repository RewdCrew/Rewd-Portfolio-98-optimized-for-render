import { useState } from "react";
import { Menu, X } from "lucide-react";
import rewdLogo from "@assets/Rewd logo_1755702000922.png";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-rewd-black/90 backdrop-blur-md border-b border-white/10 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img src={rewdLogo} alt="REWD Logo" className="h-8 w-auto" data-testid="nav-logo" />
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-sm" data-testid="nav-about">About</a>
            <a href="#portfolio" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-sm" data-testid="nav-portfolio">Portfolio</a>
            <a href="#performances" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-sm" data-testid="nav-performances">Performances</a>
            <a href="#reviews" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-sm" data-testid="nav-reviews">Reviews</a>
            <a href="#contact" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-sm" data-testid="nav-contact">Contact</a>
            <a href="#merch" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-sm" data-testid="nav-merch">Merch</a>
          </div>
          
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden text-rewd-white hover:text-rewd-red transition-all duration-300 drop-shadow-sm"
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-4" data-testid="mobile-menu">
            <a href="#about" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-sm" data-testid="mobile-nav-about">About</a>
            <a href="#portfolio" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-sm" data-testid="mobile-nav-portfolio">Portfolio</a>
            <a href="#performances" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-sm" data-testid="mobile-nav-performances">Performances</a>
            <a href="#reviews" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-sm" data-testid="mobile-nav-reviews">Reviews</a>
            <a href="#contact" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-sm" data-testid="mobile-nav-contact">Contact</a>
            <a href="#merch" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-sm" data-testid="mobile-nav-merch">Merch</a>
          </div>
        )}
      </div>
    </nav>
  );
}
