import { Mail } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

const contactImage = "/assets/rewd-3 (1)_1755701492531.jpg";

export default function ContactSection() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="py-20 bg-rewd-black">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-5xl font-black text-rewd-white mb-12 text-center" data-testid="contact-title">
          {t('contact.title')} <span className="text-rewd-red">{t('contact.titleHighlight')}</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold text-rewd-white mb-8" data-testid="contact-work-together-title">{t('contact.workTogether')}</h3>
            
            <div className="space-y-6">
              <div className="flex items-center justify-center md:justify-start space-x-4" data-testid="contact-email">
                <div className="bg-rewd-red p-3 rounded-full">
                  <Mail className="w-6 h-6 text-rewd-white" />
                </div>
                <div>
                  <p className="text-gray-300">{t('contact.email')}</p>
                  <a 
                    href="mailto:Vincent.willhans@gmail.com" 
                    className="text-rewd-white font-bold text-lg hover:text-rewd-red transition-all duration-300"
                    data-testid="link-email"
                  >
                    Vincent.willhans@gmail.com
                  </a>
                </div>
              </div>
            </div>
            
            <div className="mt-8" data-testid="contact-services">
              <h4 className="text-rewd-red font-bold mb-4">{t('contact.availableFor')}</h4>
              <ul className="text-gray-300 space-y-2">
                <li data-testid="service-live-performances">• {t('contact.livePerformances')}</li>
                <li data-testid="service-corporate-events">• {t('contact.corporateEvents')}</li>
                <li data-testid="service-music-collaborations">• {t('contact.musicCollaborations')}</li>
                <li data-testid="service-competition-judging">• {t('contact.competitionJudging')}</li>
                <li data-testid="service-workshop-sessions">• {t('contact.workshopSessions')}</li>
              </ul>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src={contactImage}
              alt="Contact Rewd for bookings" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="contact-image"
            />
            <div className="absolute inset-0 bg-rewd-red/20 rounded-2xl"></div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
