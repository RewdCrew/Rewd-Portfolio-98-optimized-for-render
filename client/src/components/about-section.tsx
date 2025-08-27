import aboutImage from "@assets/rewd-1_1755701488976.jpg";
import rewdLogo from "@assets/Rewd logo_1755702000922.png";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import OptimizedImage from "./optimized-image";

export default function AboutSection() {
  const { ref, hasBeenVisible } = useIntersectionObserver();

  return (
    <section id="about" className="pt-40 pb-20 bg-background dark:bg-rewd-black">
      <div className="container mx-auto px-4 max-w-6xl">
        <div 
          ref={ref}
          className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
            hasBeenVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
          }`}
        >
          <div>
            <h2 className="text-5xl font-black mb-8 text-foreground" data-testid="about-title">
              About
            </h2>
            <div className="text-lg leading-relaxed space-y-6 text-foreground" data-testid="about-content">
              <p><strong className="text-rewd-red">Rewd</strong> is one of Sweden's top beatboxers. He has gathered millions of views across social media.</p>
              
              <p>For the past seven years, he has been performing live on stage, sharing the spotlight with various artists, such as <strong>Dogge Doggelito</strong> and <strong>Trainspotters</strong>.</p>
              
              <p>He was crowned <strong className="text-rewd-red">Vice-Champion</strong> at the 2024 Swedish Beatbox Championships. Over the last five years alone, he has performed at approximately <strong>50 events</strong>, including a highlight performance for <strong>Tyler1 at DreamHack</strong>.</p>
            </div>
            
            <div className="grid grid-cols-3 gap-6 mt-8" data-testid="about-stats">
              <div className="text-center">
                <div className="text-3xl font-black text-rewd-red mb-2" data-testid="stat-years">7+</div>
                <div className="text-sm font-medium text-foreground">Years Performing</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-rewd-red mb-2" data-testid="stat-events">50+</div>
                <div className="text-sm font-medium text-foreground">Events</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-rewd-red mb-2" data-testid="stat-ranking">#2</div>
                <div className="text-sm font-medium text-foreground">Sweden 2024</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <OptimizedImage
              src={aboutImage}
              alt="Vincent Söder Willhans (Rewd) portrait" 
              className="rounded-2xl shadow-2xl w-full h-auto hover-scale transition-all duration-300"
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-testid="about-portrait"
            />
            <div className="absolute -bottom-6 -right-6 bg-rewd-red text-rewd-white p-6 rounded-2xl shadow-xl" data-testid="about-achievement-badge">
              <div className="text-2xl font-black">Vice-Champion</div>
              <div className="text-sm">Sweden 2024</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
