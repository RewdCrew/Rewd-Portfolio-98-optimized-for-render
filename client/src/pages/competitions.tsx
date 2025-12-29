import { useState } from 'react';
import { Trophy, Play, ChevronDown, ChevronUp, Medal, Star, Crown, Award } from 'lucide-react';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { BackToTop } from '@/components/back-to-top';
import { SEOHead } from '@/components/seo-head';
import { useLanguage } from '@/hooks/use-language';
import { motion, AnimatePresence } from 'framer-motion';

interface CompetitionVideo {
  title: string;
  url: string;
  videoId: string;
}

interface CompetitionYear {
  year: number;
  title: string;
  achievements: string[];
  videos: CompetitionVideo[];
  icon: 'crown' | 'medal' | 'trophy' | 'star' | 'award';
  highlight?: boolean;
}

const competitionData: CompetitionYear[] = [
  {
    year: 2025,
    title: "3rd Place Nationally & Tag-Team Champion",
    achievements: ["Swedish Beatbox Championship - 3rd Place", "Tag-Team Champions"],
    videos: [
      { title: "Swedish Championship 2025", url: "https://www.youtube.com/watch?v=KOoOhhLrlww&t=11204s", videoId: "KOoOhhLrlww" }
    ],
    icon: 'crown',
    highlight: true
  },
  {
    year: 2024,
    title: "Vice-Champion Nationally & Top 8 NUE",
    achievements: ["Swedish Beatbox Championship - Vice-Champion (2nd Place)", "NUE Beatbox Championship - Top 8"],
    videos: [
      { title: "Swedish Championship 2024", url: "https://www.youtube.com/watch?v=F_svGN9mbGU", videoId: "F_svGN9mbGU" },
      { title: "NUE Beatbox 2024", url: "https://www.youtube.com/watch?v=olPLP7drP30&t=229s", videoId: "olPLP7drP30" }
    ],
    icon: 'medal',
    highlight: true
  },
  {
    year: 2023,
    title: "3rd Place Nationally & 3rd Place Jam Championship",
    achievements: ["Swedish Beatbox Championship - 3rd Place", "Jam Beatbox Championship - 3rd Place"],
    videos: [
      { title: "Swedish Championship 2023", url: "https://www.youtube.com/watch?v=UWn2i6bKtLY", videoId: "UWn2i6bKtLY" },
      { title: "Jam Beatbox Championship", url: "https://www.youtube.com/watch?v=YjvGIH6O1qw&t=21918s", videoId: "YjvGIH6O1qw" }
    ],
    icon: 'trophy'
  },
  {
    year: 2022,
    title: "1st Seed Wildcards & Top 8 Nationally",
    achievements: ["Swedish Beatbox Championship Wildcards - 1st Seed", "Swedish Beatbox Championship - Top 8"],
    videos: [
      { title: "Swedish Championship Wildcards 2022", url: "https://www.youtube.com/watch?v=KPWAqIMGCWk", videoId: "KPWAqIMGCWk" }
    ],
    icon: 'star'
  },
  {
    year: 2019,
    title: "Spring Beast & Swedish Championship",
    achievements: ["Spring Beast Beatbox Battle", "Swedish Beatbox Championship"],
    videos: [
      { title: "Spring Beast Beatbox Battle", url: "https://www.youtube.com/watch?v=dFPlwvUA0xw", videoId: "dFPlwvUA0xw" },
      { title: "Swedish Championship 2019", url: "https://www.youtube.com/watch?v=OdJ9Fq1hhOA", videoId: "OdJ9Fq1hhOA" }
    ],
    icon: 'award'
  }
];

function getIcon(type: CompetitionYear['icon']) {
  switch (type) {
    case 'crown': return Crown;
    case 'medal': return Medal;
    case 'trophy': return Trophy;
    case 'star': return Star;
    case 'award': return Award;
    default: return Trophy;
  }
}

function TimelineCard({ competition, index }: { competition: CompetitionYear; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const Icon = getIcon(competition.icon);
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative flex items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col md:gap-8 gap-4`}
    >
      {/* Timeline Node */}
      <div className="absolute left-1/2 transform -translate-x-1/2 z-20 hidden md:block">
        <motion.div 
          whileHover={{ scale: 1.2 }}
          className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl cursor-pointer
            ${competition.highlight 
              ? 'bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 shadow-yellow-500/50' 
              : 'bg-gradient-to-br from-gray-700 to-gray-800 border-2 border-yellow-500/50'
            }`}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <Icon className={`w-7 h-7 ${competition.highlight ? 'text-white' : 'text-yellow-500'}`} />
        </motion.div>
        
        {/* Year Badge */}
        <div className={`absolute -bottom-8 left-1/2 transform -translate-x-1/2 
          ${competition.highlight ? 'bg-yellow-500 text-black' : 'bg-gray-800 text-yellow-500 border border-yellow-500/50'}
          px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap`}>
          {competition.year}
        </div>
      </div>

      {/* Content Card */}
      <div className={`w-full md:w-[calc(50%-4rem)] ${isEven ? 'md:pr-8' : 'md:pl-8'}`}>
        <motion.div 
          layout
          className={`relative overflow-hidden rounded-2xl cursor-pointer
            ${competition.highlight 
              ? 'bg-gradient-to-br from-yellow-500/20 via-orange-500/10 to-red-500/20 border-2 border-yellow-500/50' 
              : 'bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-gray-700/50'
            }
            backdrop-blur-lg shadow-2xl hover:shadow-yellow-500/20 transition-all duration-300`}
          onClick={() => setIsExpanded(!isExpanded)}
          whileHover={{ scale: 1.02 }}
        >
          {/* Mobile Year Badge */}
          <div className="md:hidden absolute top-4 right-4">
            <div className={`${competition.highlight ? 'bg-yellow-500 text-black' : 'bg-gray-700 text-yellow-500'}
              px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2`}>
              <Icon className="w-4 h-4" />
              {competition.year}
            </div>
          </div>

          {/* Highlight Glow */}
          {competition.highlight && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500"></div>
          )}

          <div className="p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1 pr-12 md:pr-4">
                <h3 className={`text-xl md:text-2xl font-bold mb-2 
                  ${competition.highlight ? 'text-yellow-400' : 'text-white'}`}>
                  {competition.title}
                </h3>
                
                {/* Achievement Tags */}
                <div className="flex flex-wrap gap-2">
                  {competition.achievements.map((achievement, i) => (
                    <span key={i} className={`text-xs px-3 py-1 rounded-full 
                      ${competition.highlight 
                        ? 'bg-yellow-500/30 text-yellow-300 border border-yellow-500/50' 
                        : 'bg-gray-700/50 text-gray-300 border border-gray-600/50'}`}>
                      {achievement}
                    </span>
                  ))}
                </div>
              </div>

              {/* Expand Button */}
              <motion.div 
                animate={{ rotate: isExpanded ? 180 : 0 }}
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0
                  ${competition.highlight ? 'bg-yellow-500/30' : 'bg-gray-700/50'}`}
              >
                <ChevronDown className={`w-5 h-5 ${competition.highlight ? 'text-yellow-400' : 'text-gray-400'}`} />
              </motion.div>
            </div>

            {/* Video Count Badge */}
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Play className="w-4 h-4" />
              <span>{competition.videos.length} video{competition.videos.length > 1 ? 's' : ''} available</span>
            </div>
          </div>

          {/* Expanded Content */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 space-y-4">
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>
                  
                  {/* Video Grid */}
                  <div className="grid gap-4">
                    {competition.videos.map((video, i) => (
                      <div key={i} className="space-y-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveVideo(activeVideo === video.videoId ? null : video.videoId);
                          }}
                          className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center gap-4
                            ${activeVideo === video.videoId 
                              ? 'bg-rewd-red/30 border border-rewd-red/50' 
                              : 'bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700/30'}`}
                        >
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0
                            ${activeVideo === video.videoId ? 'bg-rewd-red' : 'bg-gray-700'}`}>
                            <Play className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-white truncate">{video.title}</h4>
                            <p className="text-sm text-gray-400">Click to {activeVideo === video.videoId ? 'hide' : 'watch'}</p>
                          </div>
                          {activeVideo === video.videoId ? (
                            <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                          )}
                        </button>
                        
                        {/* Embedded Video */}
                        <AnimatePresence>
                          {activeVideo === video.videoId && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div className="aspect-video rounded-xl overflow-hidden bg-black">
                                <iframe
                                  src={`https://www.youtube.com/embed/${video.videoId}?autoplay=0`}
                                  title={video.title}
                                  className="w-full h-full"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Spacer for alternating layout */}
      <div className="hidden md:block w-[calc(50%-4rem)]"></div>
    </motion.div>
  );
}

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
        title={t('competitions.title')}
        description={t('competitions.subtitle')}
      />
      <Navigation />
      
      <main className="pt-20 relative z-10">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          {/* Hero Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-rewd-black/90 via-gray-900/80 to-black/90"></div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            {/* Main Title with Epic Styling */}
            <div className="mb-8 relative">
              {/* Positioned Glow Effect */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-yellow-500/30 to-rewd-red/30 rounded-full blur-3xl animate-pulse"></div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-6xl md:text-8xl lg:text-9xl font-black mb-4 relative z-10"
              >
                <span className="bg-gradient-to-r from-yellow-500 via-yellow-400 to-rewd-red bg-clip-text text-transparent drop-shadow-2xl">
                  {t('competitions.champion')}
                </span>
              </motion.h1>
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-6xl lg:text-7xl font-black relative -mt-2 md:-mt-4 z-10"
              >
                <span className="text-white drop-shadow-2xl">
                  {t('competitions.timeline')}
                </span>
              </motion.h1>
              
              {/* Accent Lines */}
              <motion.div 
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex justify-center items-center gap-4 mt-8"
              >
                <div className="w-16 h-1 bg-gradient-to-r from-transparent to-yellow-500"></div>
                <div className="w-4 h-4 bg-yellow-500 rotate-45"></div>
                <div className="w-32 h-1 bg-gradient-to-r from-yellow-500 to-rewd-red"></div>
                <div className="w-4 h-4 bg-rewd-red rotate-45"></div>
                <div className="w-16 h-1 bg-gradient-to-r from-rewd-red to-transparent"></div>
              </motion.div>
            </div>
            
            {/* Achievement Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-6 md:gap-8 mt-12"
            >
              <div className="text-center px-4">
                <div className="text-2xl md:text-3xl font-bold text-yellow-500">7+</div>
                <div className="text-gray-400 text-xs md:text-sm uppercase tracking-wider">
                  {t('competitions.yearsPro')}
                </div>
              </div>
              <div className="text-center px-4">
                <div className="text-2xl md:text-3xl font-bold text-yellow-500">2024</div>
                <div className="text-gray-400 text-xs md:text-sm uppercase tracking-wider">
                  {t('competitions.viceChampion')}
                </div>
              </div>
              <div className="text-center px-4">
                <div className="text-2xl md:text-3xl font-bold text-yellow-500">2025</div>
                <div className="text-gray-400 text-xs md:text-sm uppercase tracking-wider">
                  Tag-Team Champion
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 md:py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-black/80 to-rewd-black/90"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            {/* Section Header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-4">
                <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-white bg-clip-text text-transparent">
                  {t('competitions.battleHistory')}
                </span>
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Click on any competition to watch the battle videos
              </p>
              
              {/* Decorative Line */}
              <div className="flex justify-center items-center gap-2 mt-6">
                <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-yellow-500"></div>
                <div className="w-3 h-3 bg-yellow-500 rotate-45"></div>
                <div className="w-24 h-0.5 bg-gradient-to-r from-yellow-500 to-rewd-red"></div>
                <div className="w-3 h-3 bg-rewd-red rotate-45"></div>
                <div className="w-12 h-0.5 bg-gradient-to-r from-rewd-red to-transparent"></div>
              </div>
            </motion.div>

            {/* Timeline */}
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-yellow-500 via-orange-500 to-rewd-red hidden md:block rounded-full"></div>
              
              {/* Mobile Vertical Line */}
              <div className="absolute left-4 w-0.5 h-full bg-gradient-to-b from-yellow-500 via-orange-500 to-rewd-red md:hidden rounded-full"></div>

              {/* Timeline Items */}
              <div className="space-y-12 md:space-y-24">
                {competitionData.map((competition, index) => (
                  <TimelineCard key={competition.year} competition={competition} index={index} />
                ))}
              </div>
              
              {/* Timeline End Cap */}
              <div className="hidden md:flex absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-8">
                <div className="w-4 h-4 bg-rewd-red rounded-full shadow-lg shadow-rewd-red/50"></div>
              </div>
            </div>

            {/* Bottom CTA */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-20"
            >
              <p className="text-gray-400 mb-6">The journey continues...</p>
              <div className="flex justify-center gap-4">
                <a 
                  href="https://www.youtube.com/@REWDBeatbox" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-gradient-to-r from-rewd-red to-red-700 hover:from-red-600 hover:to-red-800 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-rewd-red/30 hover:shadow-rewd-red/50"
                >
                  Subscribe on YouTube
                </a>
              </div>
            </motion.div>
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
