import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import LanguageSwitcher from "./language-switcher";
import ThemeToggle from "./theme-toggle";
import { useLanguage } from "@/contexts/language-context";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { t } = useLanguage();
  
  const isHomePage = location === "/" || location === "";

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const homeSections = [
    { href: "#about", label: t('navigation.about'), testId: "nav-section-about" },
    { href: "#portfolio", label: t('navigation.portfolio'), testId: "nav-section-portfolio" },
    { href: "#performances", label: t('navigation.performances'), testId: "nav-section-performances" },
    { href: "#reviews", label: t('navigation.reviews'), testId: "nav-section-reviews" },
  ];

  const linkStyle = {
    textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'
  };

  return (
    <>
      {/* Main Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-rewd-black/95 backdrop-blur-lg border-b border-white/20 z-50 shadow-xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center mr-8 flex-shrink-0">
              <a href="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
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
              
              {/* Mobile Section Links - Only show when on home page */}
              {isHomePage && (
                <div className="pl-4 space-y-1 border-l-2 border-rewd-red/30">
                  {homeSections.map((section) => (
                    <a
                      key={section.href}
                      href={section.href}
                      onClick={closeMobileMenu}
                      className="block text-gray-400 hover:text-rewd-red transition-all duration-300 text-sm py-1.5"
                      data-testid={`mobile-${section.testId}`}
                    >
                      {section.label}
                    </a>
                  ))}
                </div>
              )}
              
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

      {/* Secondary Section Bar - Only visible on home page */}
      {isHomePage && (
        <div className="fixed top-[73px] left-0 right-0 bg-gradient-to-r from-rewd-black via-gray-900 to-rewd-black border-b border-rewd-red/20 z-40 hidden md:block">
          <div className="container mx-auto px-4">
            <div className="flex justify-center items-center gap-1 py-2">
              {homeSections.map((section, index) => (
                <a
                  key={section.href}
                  href={section.href}
                  className="px-4 py-1.5 text-sm text-gray-400 hover:text-white hover:bg-rewd-red/20 rounded-full transition-all duration-200"
                  data-testid={section.testId}
                >
                  {section.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
