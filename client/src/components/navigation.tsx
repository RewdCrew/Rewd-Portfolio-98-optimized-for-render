import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import LanguageSwitcher from "./language-switcher";
import ThemeToggle from "./theme-toggle";
import { useLanguage } from "@/contexts/language-context";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileAboutOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsAboutDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const homeSections = [
    { href: "/#about", label: t('navigation.about'), testId: "nav-about" },
    { href: "/#portfolio", label: t('navigation.portfolio'), testId: "nav-portfolio" },
    { href: "/#performances", label: t('navigation.performances'), testId: "nav-performances" },
    { href: "/#reviews", label: t('navigation.reviews'), testId: "nav-reviews" },
  ];

  const linkStyle = {
    textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-rewd-black/95 backdrop-blur-lg border-b border-white/20 z-50 shadow-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center mr-8 flex-shrink-0">
            <a href="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <img src="/rewd-logo.png" alt="REWD Logo" className="h-8 w-auto cursor-pointer object-contain" data-testid="nav-logo" />
            </a>
          </div>
          
          <div className="hidden md:flex space-x-6 items-center">
            {/* About Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsAboutDropdownOpen(!isAboutDropdownOpen)}
                onMouseEnter={() => setIsAboutDropdownOpen(true)}
                className="flex items-center gap-1 text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap"
                style={linkStyle}
                data-testid="nav-about-dropdown"
              >
                {t('navigation.about')}
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isAboutDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Dropdown Menu */}
              {isAboutDropdownOpen && (
                <div 
                  className="absolute top-full left-0 mt-2 w-48 bg-rewd-black/95 backdrop-blur-lg border border-white/20 rounded-lg shadow-xl overflow-hidden"
                  onMouseLeave={() => setIsAboutDropdownOpen(false)}
                >
                  <div className="py-2">
                    <div className="px-4 py-2 text-xs text-gray-400 uppercase tracking-wider border-b border-white/10">
                      Home Sections
                    </div>
                    {homeSections.map((section) => (
                      <a
                        key={section.href}
                        href={section.href}
                        onClick={() => setIsAboutDropdownOpen(false)}
                        className="block px-4 py-2.5 text-rewd-white hover:text-rewd-red hover:bg-white/5 transition-all duration-200 font-medium"
                        data-testid={section.testId}
                      >
                        {section.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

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
            {/* Mobile About Accordion */}
            <div className="border-b border-white/10 pb-2">
              <button
                onClick={() => setIsMobileAboutOpen(!isMobileAboutOpen)}
                className="flex items-center justify-between w-full text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg py-2"
                style={linkStyle}
                data-testid="mobile-nav-about-toggle"
              >
                <span>{t('navigation.about')}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isMobileAboutOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isMobileAboutOpen && (
                <div className="pl-4 space-y-2 mt-2 border-l-2 border-rewd-red/50">
                  {homeSections.map((section) => (
                    <a
                      key={section.href}
                      href={section.href}
                      onClick={closeMobileMenu}
                      className="block text-gray-300 hover:text-rewd-red transition-all duration-300 font-medium py-1.5"
                      data-testid={`mobile-${section.testId}`}
                    >
                      {section.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            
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
