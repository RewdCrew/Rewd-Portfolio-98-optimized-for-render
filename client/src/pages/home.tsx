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

export default function Home() {
  return (
    <div className="min-h-screen">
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
    </div>
  );
}
