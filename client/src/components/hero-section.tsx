import heroImage from "@assets/DSC_6557_WEBB_1756159207751.jpg";
import rewdLogo from "@assets/Rewd logo_1755702000922.png";
import { useLanguage } from "@/contexts/language-context";

export default function HeroSection() {
  const { t } = useLanguage();
  
  return (
    <section className="min-h-screen flex items-center justify-center bg-rewd-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-overlay"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: `url(${heroImage})`
        }}
      ></div>
      
      <div className="relative z-10 text-center text-rewd-white px-4">
        <div className="mb-6 flex justify-center" data-testid="hero-title">
          <img src={rewdLogo} alt="REWD" className="h-24 md:h-32 w-auto filter drop-shadow-lg" />
        </div>
        <h2 className="text-2xl md:text-4xl font-bold mb-4 text-shadow" data-testid="hero-subtitle">{t('hero.name')}</h2>
        <p className="text-xl md:text-2xl mb-8 text-shadow" data-testid="hero-description">{t('hero.title')}</p>
        <a 
          href="#about" 
          className="inline-block bg-rewd-red text-rewd-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-all duration-300 hover-scale shadow-lg"
          data-testid="button-discover-journey"
        >
          {t('hero.cta')}
        </a>
      </div>
    </section>
  );
}
