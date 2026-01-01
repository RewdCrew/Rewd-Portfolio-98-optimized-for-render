import { useEffect, useState } from "react";
import { Link } from "wouter";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import PortfolioSection from "@/components/portfolio-section";
import PerformancesSection from "@/components/performances-section";
import ReviewsSection from "@/components/reviews-section";
import MerchSection from "@/components/merch-section";
import Footer from "@/components/footer";
import StickyBookButton from "@/components/sticky-book-button";
import { BackToTop } from "@/components/back-to-top";
import { SEOHead } from "@/components/seo-head";
import { Settings } from "lucide-react";
import CinematicIntro from "@/components/cinematic-intro";

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);
  
  useEffect(() => {
    // Handle hash scrolling when component mounts or hash changes
    const scrollToSection = () => {
      const hash = window.location.hash;
      if (hash) {
        // Remove the # from hash
        const sectionId = hash.substring(1);
        const element = document.getElementById(sectionId);
        
        if (element) {
          // Add a small delay to ensure the page is fully rendered
          setTimeout(() => {
            element.scrollIntoView({ 
              behavior: 'smooth',
              block: 'start'
            });
          }, 100);
        }
      }
    };

    // Scroll to section on mount
    scrollToSection();

    // Listen for hash changes
    window.addEventListener('hashchange', scrollToSection);

    // Cleanup event listener
    return () => {
      window.removeEventListener('hashchange', scrollToSection);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background dark:bg-rewd-black">
      <CinematicIntro onComplete={() => setIntroComplete(true)} />
      <SEOHead 
        title="REWD - Sweden's Top Beatboxer | Professional Beatboxing Services"
        description="Vincent Söder Willhans (REWD) is Sweden's top beatboxer and Vice-Champion 2024. Book professional beatboxing performances for events, competitions, and entertainment."
      />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      <PerformancesSection />
      <ReviewsSection />
      <MerchSection />
      <Footer />
      <StickyBookButton />
      <BackToTop />
      
      {/* Floating Admin Button - Bottom Left */}
      <Link href="/admin">
        <button
          className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-gray-800/80 dark:bg-gray-700/80 hover:bg-gray-700 dark:hover:bg-gray-600 text-white shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110"
          data-testid="button-admin-access"
          aria-label="Admin Panel"
        >
          <Settings className="w-5 h-5" />
        </button>
      </Link>
    </div>
  );
}
