import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "wouter";
import rewdLogo from "@assets/Rewd logo_1755702000922.png";
import LanguageSwitcher from "./language-switcher";
import ThemeToggle from "./theme-toggle";
import { useLanguage } from "@/contexts/language-context";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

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
            <a href="/#about" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-about">{t('navigation.about')}</a>
            <a href="/#portfolio" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-portfolio">{t('navigation.portfolio')}</a>
            <a href="/#performances" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-performances">{t('navigation.performances')}</a>
            <a href="/#reviews" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-reviews">{t('navigation.reviews')}</a>
            <Link href="/videos" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-videos">{t('navigation.videos')}</Link>
            <Link href="/competitions" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-competitions">{t('navigation.competitions')}</Link>
            <Link href="/press-kit" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-press-kit">{t('navigation.pressKit')}</Link>
            <Link href="/booking" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-booking">{t('navigation.booking')}</Link>
            <Link href="/merch" className="text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg whitespace-nowrap" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="nav-merch">{t('navigation.merch')}</Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-2">
            <ThemeToggle />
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
            <a href="/#about" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-about">{t('navigation.about')}</a>
            <a href="/#portfolio" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-portfolio">{t('navigation.portfolio')}</a>
            <a href="/#performances" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-performances">{t('navigation.performances')}</a>
            <a href="/#reviews" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-reviews">{t('navigation.reviews')}</a>
            <Link href="/videos" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-videos">{t('navigation.videos')}</Link>
            <Link href="/competitions" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-competitions">{t('navigation.competitions')}</Link>
            <Link href="/press-kit" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-press-kit">{t('navigation.pressKit')}</Link>
            <Link href="/booking" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-booking">{t('navigation.booking')}</Link>
            <Link href="/merch" onClick={closeMobileMenu} className="block text-rewd-white hover:text-rewd-red transition-all duration-300 font-medium drop-shadow-lg" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8), 0 0 10px rgba(0,0,0,0.3)'}} data-testid="mobile-nav-merch">{t('navigation.merch')}</Link>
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
