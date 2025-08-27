import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import PortfolioSection from "@/components/portfolio-section";
import PerformancesSection from "@/components/performances-section";
import ReviewsSection from "@/components/reviews-section";
import ContactSection from "@/components/contact-section";
import MerchSection from "@/components/merch-section";
import Footer from "@/components/footer";
import StickyBookButton from "@/components/sticky-book-button";
import { BackToTop } from "@/components/back-to-top";
import { SEOHead } from "@/components/seo-head";

export default function Home() {
  return (
    <div className="min-h-screen">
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
      <ContactSection />
      <MerchSection />
      <Footer />
      <StickyBookButton />
      <BackToTop />
    </div>
  );
}
