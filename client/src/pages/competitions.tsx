import { Trophy } from 'lucide-react';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { BackToTop } from '@/components/back-to-top';
import { SEOHead } from '@/components/seo-head';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/use-language';

export default function CompetitionsPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-rewd-black relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-40 h-40 bg-yellow-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 left-20 w-56 h-56 bg-rewd-red rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 right-1/4 w-48 h-48 bg-yellow-600 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-1/4 left-10 w-32 h-32 bg-red-700 rounded-full blur-3xl animate-pulse delay-3000"></div>
      </div>
      
      {/* Trophy Pattern Overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffd700' fill-opacity='0.1'%3E%3Cpath d='M40 20l8 16h16l-12 12 4 16-16-8-16 8 4-16-12-12h16z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      <SEOHead 
        title={t({ en: 'Competition Timeline - REWD\'s Achievements', sv: 'Tävlingstidslinje - REWDs Prestationer' })}
        description={t({ 
          en: 'Explore REWD\'s competition journey and achievements in beatboxing. From national championships to international competitions.',
          sv: 'Utforska REWDs tävlingsresa och prestationer inom beatboxing. Från nationella mästerskap till internationella tävlingar.'
        })}
      />
      <Navigation />
      
      <main className="pt-20 relative z-10">
        {/* Hero Section */}
        <section className="relative py-32 overflow-hidden">
          {/* Hero Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-rewd-black/90 via-gray-900/80 to-black/90"></div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            {/* Main Title with Epic Styling */}
            <div className="mb-8 relative">
              {/* Positioned Glow Effect */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-yellow-500/30 to-rewd-red/30 rounded-full blur-3xl animate-pulse"></div>
              
              <h1 className="text-8xl md:text-9xl font-black mb-4 relative z-10">
                <span className="bg-gradient-to-r from-yellow-500 via-yellow-400 to-rewd-red bg-clip-text text-transparent drop-shadow-2xl">
                  {t({ en: 'CHAMPION', sv: 'MÄSTARE' })}
                </span>
              </h1>
              <h1 className="text-6xl md:text-7xl font-black relative -mt-4 z-10">
                <span className="text-white drop-shadow-2xl">
                  {t({ en: 'TIMELINE', sv: 'TIDSLINJE' })}
                </span>
              </h1>
              
              {/* Accent Lines */}
              <div className="flex justify-center items-center gap-4 mt-8">
                <div className="w-16 h-1 bg-gradient-to-r from-transparent to-yellow-500"></div>
                <div className="w-4 h-4 bg-yellow-500 rotate-45"></div>
                <div className="w-32 h-1 bg-gradient-to-r from-yellow-500 to-rewd-red"></div>
                <div className="w-4 h-4 bg-rewd-red rotate-45"></div>
                <div className="w-16 h-1 bg-gradient-to-r from-rewd-red to-transparent"></div>
              </div>
            </div>
            
            {/* Achievement Stats */}
            <div className="flex justify-center gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-500">7</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">
                  {t({ en: 'Years Pro', sv: 'År Proffs' })}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-500">2024</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">
                  {t({ en: 'Vice-Champion', sv: 'Vice-Mästare' })}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-500">15+</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">
                  {t({ en: 'Competitions', sv: 'Tävlingar' })}
                </div>
              </div>
            </div>
          </div>
        </section>



        {/* Coming Soon Section */}
        <section className="py-24 relative">
          {/* Section Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-black/80 to-rewd-black/90"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              {/* Main Content */}
              <div className="mb-16">
                <div className="relative mb-8">
                  {/* Glowing Background Effect */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-yellow-500/20 to-rewd-red/20 rounded-full blur-3xl"></div>
                  
                  <h2 className="text-6xl font-black mb-6 relative z-10">
                    <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-white bg-clip-text text-transparent drop-shadow-2xl">
                      {t({ en: 'BATTLE HISTORY', sv: 'BATTLE-HISTORIK' })}
                    </span>
                  </h2>
                  
                  {/* Stylized Underline */}
                  <div className="flex justify-center items-center gap-2">
                    <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-yellow-500"></div>
                    <div className="w-3 h-3 bg-yellow-500 rotate-45"></div>
                    <div className="w-24 h-0.5 bg-gradient-to-r from-yellow-500 to-rewd-red"></div>
                    <div className="w-3 h-3 bg-rewd-red rotate-45"></div>
                    <div className="w-12 h-0.5 bg-gradient-to-r from-rewd-red to-transparent"></div>
                  </div>
                </div>
              </div>
              
              {/* Coming Soon Card */}
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-lg border border-yellow-500/30 rounded-3xl p-12 shadow-2xl">
                <div className="mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-yellow-500 to-rewd-red rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-yellow-500/50">
                    <Trophy className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-3xl font-bold text-white mb-4">
                    {t({ en: 'Competition Archive Coming Soon', sv: 'Tävlingsarkiv Kommer Snart' })}
                  </h3>
                  
                  <p className="text-xl text-gray-300 leading-relaxed">
                    {t({ 
                      en: 'REWD\'s complete competition timeline is being prepared. From local battles to international championships, witness the journey of Sweden\'s top beatboxer.',
                      sv: 'REWDs kompletta tävlingstidslinje förbereds. Från lokala battles till internationella mästerskap, bevittna resan för Sveriges främsta beatboxer.'
                    })}
                  </p>
                </div>
                
                {/* Key Achievements Preview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center p-6 bg-gray-800/30 rounded-xl border border-yellow-500/20">
                    <div className="text-2xl font-bold text-yellow-500 mb-2">2024</div>
                    <div className="text-gray-300 text-sm">
                      {t({ en: 'Vice-Champion', sv: 'Vice-Mästare' })}
                    </div>
                  </div>
                  <div className="text-center p-6 bg-gray-800/30 rounded-xl border border-yellow-500/20">
                    <div className="text-2xl font-bold text-yellow-500 mb-2">15+</div>
                    <div className="text-gray-300 text-sm">
                      {t({ en: 'Competitions', sv: 'Tävlingar' })}
                    </div>
                  </div>
                  <div className="text-center p-6 bg-gray-800/30 rounded-xl border border-yellow-500/20">
                    <div className="text-2xl font-bold text-yellow-500 mb-2">7</div>
                    <div className="text-gray-300 text-sm">
                      {t({ en: 'Years Experience', sv: 'Års Erfarenhet' })}
                    </div>
                  </div>
                </div>
                
                <div className="text-gray-400 text-sm">
                  {t({ en: 'Stay tuned for the complete timeline...', sv: 'Håll utkik efter den kompletta tidslinjen...' })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 relative">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-rewd-black/95 via-gray-900/90 to-black/95"></div>
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-rewd-red/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="text-5xl font-black mb-8">
              <span className="bg-gradient-to-r from-yellow-400 to-rewd-red bg-clip-text text-transparent">
                {t({ en: 'CHALLENGE THE CHAMPION', sv: 'UTMANA MÄSTAREN' })}
              </span>
            </h2>
            <p className="text-2xl mb-12 max-w-3xl mx-auto text-gray-300 leading-relaxed">
              {t({ 
                en: 'Book REWD for your next beatbox battle, competition, or event and experience championship-level performance.',
                sv: 'Boka REWD för din nästa beatbox-battle, tävling eller evenemang och upplev prestationer på mästarskapsnivå.'
              })}
            </p>
            <Button 
              onClick={() => window.location.href = '/booking'}
              className="bg-gradient-to-r from-yellow-500 to-rewd-red hover:from-yellow-600 hover:to-red-700 text-white px-12 py-4 text-xl font-bold rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300 border-0"
              data-testid="button-book-rewd"
            >
              {t({ en: 'BOOK REWD NOW', sv: 'BOKA REWD NU' })}
            </Button>
          </div>
        </section>
      </main>

      <BackToTop />
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}