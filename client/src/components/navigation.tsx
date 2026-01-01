import { useState, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import LanguageSwitcher from "./language-switcher";
import ThemeToggle from "./theme-toggle";
import { useLanguage } from "@/contexts/language-context";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { t } = useLanguage();
  const [logoClickCount, setLogoClickCount] = useState(0);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const isHomePage = location === "/" || location === "";
  
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    setLogoClickCount(prev => {
      const newCount = prev + 1;
      
      if (clickTimeoutRef.current) {
        clearTimeout(clickTimeoutRef.current);
      }
      
      clickTimeoutRef.current = setTimeout(() => {
        setLogoClickCount(0);
      }, 2000);
      
      if (newCount >= 10) {
        window.dispatchEvent(new CustomEvent('replay-intro'));
        setLogoClickCount(0);
        if (clickTimeoutRef.current) {
          clearTimeout(clickTimeoutRef.current);
        }
        return 0;
      }
      
      return newCount;
    });
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const linkStyle = {
    textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-rewd-black/95 backdrop-blur-lg border-b border-white/20 z-50 shadow-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center mr-8 flex-shrink-0">
            <a href="/" onClick={handleLogoClick}>
              <img src="/rewd-logo.png" alt="REWD Logo" className="h-8 w-auto cursor-pointer object-contain" data-testid="nav-logo" />
            </a>
          </div>
          
          <div className="hidden md:flex space-x-6 items-center">
            <a 
              href="/" 
              className={`text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap ${isHomePage ? 'text-rewd-red' : ''}`}
              style={linkStyle} 
              data-testid="nav-home"
            >
              Home
            </a>
            <Link href="/videos" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={linkStyle} data-testid="nav-videos">{t('navigation.videos')}</Link>
            <Link href="/competitions" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={linkStyle} data-testid="nav-competitions">{t('navigation.competitions')}</Link>
            <Link href="/press-kit" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={linkStyle} data-testid="nav-press-kit">{t('navigation.pressKit')}</Link>
            <Link href="/booking" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={linkStyle} data-testid="nav-booking">{t('navigation.booking')}</Link>
            <Link href="/merch" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={linkStyle} data-testid="nav-merch">{t('navigation.merch')}</Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-2">
            <ThemeToggle />
            <LanguageSwitcher />
          </div>
          
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden text-rewd-white hover:text-rewd-red transition-all duration-300 drop-shadow-lg"
            style={linkStyle}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-2" data-testid="mobile-menu">
            <a href="/" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg py-2" style={linkStyle} data-testid="mobile-nav-home">Home</a>
            <Link href="/videos" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg py-2" style={linkStyle} data-testid="mobile-nav-videos">{t('navigation.videos')}</Link>
            <Link href="/competitions" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg py-2" style={linkStyle} data-testid="mobile-nav-competitions">{t('navigation.competitions')}</Link>
            <Link href="/press-kit" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg py-2" style={linkStyle} data-testid="mobile-nav-press-kit">{t('navigation.pressKit')}</Link>
            <Link href="/booking" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg py-2" style={linkStyle} data-testid="mobile-nav-booking">{t('navigation.booking')}</Link>
            <Link href="/merch" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg py-2" style={linkStyle} data-testid="mobile-nav-merch">{t('navigation.merch')}</Link>
            <div className="pt-4 border-t border-white/20 space-y-4">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
