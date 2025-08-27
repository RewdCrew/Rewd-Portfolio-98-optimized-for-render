import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Play, Clock, Filter, Grid, List } from 'lucide-react';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { BackToTop } from '@/components/back-to-top';
import { SEOHead } from '@/components/seo-head';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useLanguage } from '@/hooks/use-language';
import type { Video } from '@shared/schema';

export default function VideosPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const { data: videos = [], isLoading } = useQuery<Video[]>({
    queryKey: ['/api/videos'],
  });

  const categories = [
    { value: 'all', label: { en: 'All Videos', sv: 'Alla Videor' } },
    { value: 'performance', label: { en: 'Performances', sv: 'Föreställningar' } },
    { value: 'tutorial', label: { en: 'Tutorials', sv: 'Handledningar' } },
    { value: 'behind-scenes', label: { en: 'Behind the Scenes', sv: 'Bakom Kulisserna' } },
    { value: 'collaboration', label: { en: 'Collaborations', sv: 'Samarbeten' } },
  ];

  const filteredVideos = videos.filter((video: Video) => {
    return selectedCategory === 'all' || video.category === selectedCategory;
  });

  const allVideos = filteredVideos;

  const getYouTubeEmbedUrl = (youtubeId: string) => {
    return `https://www.youtube.com/embed/${youtubeId}`;
  };

  const getYouTubeThumbnail = (youtubeId: string) => {
    return `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <main className="pt-20">
          <div className="container mx-auto px-4 py-20">
            <div className="text-center">
              <div className="animate-spin w-12 h-12 border-4 border-rewd-red border-t-transparent rounded-full mx-auto mb-4"></div>
              <p>{t({ en: 'Loading videos...', sv: 'Laddar videor...' })}</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-rewd-black relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-rewd-red rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/4 right-20 w-48 h-48 bg-red-600 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-rewd-red rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-1/3 right-10 w-36 h-36 bg-red-700 rounded-full blur-3xl animate-pulse delay-3000"></div>
      </div>
      
      {/* Geometric Pattern Overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff0000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      <SEOHead 
        title={t({ en: 'Music Videos - REWD Beatboxing Performances', sv: 'Musikvideor - REWD Beatbox-föreställningar' })}
        description={t({ 
          en: 'Watch REWD\'s best beatboxing performances, tutorials, and behind-the-scenes content. Experience the artistry of Sweden\'s premier beatboxer.',
          sv: 'Titta på REWDs bästa beatbox-föreställningar, tutorials och behind-the-scenes-innehåll. Upplev konstnärligheten hos Sveriges främsta beatboxer.'
        })}
      />
      <Navigation />
      
      <main className="pt-20 relative z-10">
        {/* Hero Section */}
        <section className="relative py-32 overflow-hidden">
          {/* Hero Background with Movement */}
          <div className="absolute inset-0 bg-gradient-to-r from-rewd-black/90 via-gray-900/80 to-black/90"></div>
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-rewd-red/20 via-transparent to-red-900/20 animate-pulse"></div>
          </div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            {/* Main Title with Epic Styling */}
            <div className="mb-8">
              <h1 className="text-8xl md:text-9xl font-black mb-4 relative">
                <span className="bg-gradient-to-r from-red-500 via-rewd-red to-red-700 bg-clip-text text-transparent drop-shadow-2xl">
                  {t({ en: 'MUSIC', sv: 'MUSIK' })}
                </span>
              </h1>
              <h1 className="text-6xl md:text-7xl font-black relative -mt-4">
                <span className="text-white drop-shadow-2xl">
                  {t({ en: 'VIDEOS', sv: 'VIDEOR' })}
                </span>
              </h1>
              
              {/* Accent Lines */}
              <div className="flex justify-center items-center gap-4 mt-8">
                <div className="w-16 h-1 bg-gradient-to-r from-transparent to-rewd-red"></div>
                <div className="w-4 h-4 bg-rewd-red rotate-45"></div>
                <div className="w-32 h-1 bg-gradient-to-r from-rewd-red to-red-700"></div>
                <div className="w-4 h-4 bg-red-700 rotate-45"></div>
                <div className="w-16 h-1 bg-gradient-to-r from-red-700 to-transparent"></div>
              </div>
            </div>
            
            <p className="text-2xl max-w-4xl mx-auto text-gray-300 font-light leading-relaxed">
              {t({ 
                en: 'Watch REWD\'s most powerful beatbox performances and competitions.',
                sv: 'Titta på REWDs mest kraftfulla beatbox-framträdanden och tävlingar.'
              })}
            </p>
            
            {/* Stats or Call to Action */}
            <div className="flex justify-center gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-rewd-red">{allVideos.length}</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">
                  {t({ en: 'Videos', sv: 'Videor' })}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-rewd-red">2024</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">
                  {t({ en: 'Vice-Champion', sv: 'Vice-Mästare' })}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-rewd-red">50+</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">
                  {t({ en: 'Shows', sv: 'Shower' })}
                </div>
              </div>
            </div>
          </div>
        </section>



        {/* Video Gallery */}
        <section className="py-24 relative">
          {/* Section Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-black/80 to-rewd-black/90"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-20">
              <div className="inline-block relative">
                {/* Glowing Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-rewd-red/20 to-red-700/20 blur-3xl scale-150"></div>
                
                <div className="relative">
                  <h2 className="text-6xl font-black mb-6 relative">
                    <span className="bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent drop-shadow-2xl">
                      {t({ en: 'THE COLLECTION', sv: 'SAMLINGEN' })}
                    </span>
                  </h2>
                  
                  {/* Stylized Underline */}
                  <div className="flex justify-center items-center gap-2">
                    <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-rewd-red"></div>
                    <div className="w-3 h-3 bg-rewd-red rotate-45"></div>
                    <div className="w-24 h-0.5 bg-gradient-to-r from-rewd-red to-red-700"></div>
                    <div className="w-3 h-3 bg-red-700 rotate-45"></div>
                    <div className="w-12 h-0.5 bg-gradient-to-r from-red-700 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allVideos.map((video: Video) => (
                <Card key={video.id} className="shadow-2xl overflow-hidden group cursor-pointer transform hover:-translate-y-2 transition-all duration-500 bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-rewd-red/20 backdrop-blur-sm">
                  <div 
                    className="relative aspect-video bg-gradient-to-br from-gray-900 to-black"
                    onClick={() => setSelectedVideo(video)}
                  >
                    <img 
                      src={video.thumbnailUrl || getYouTubeThumbnail(video.youtubeId)} 
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/80 transition-all duration-500">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 bg-gradient-to-r from-rewd-red to-red-600 rounded-full flex items-center justify-center group-hover:scale-125 transition-all duration-500 shadow-2xl group-hover:shadow-red-500/50">
                          <Play className="w-10 h-10 text-white ml-1 drop-shadow-lg" />
                        </div>
                      </div>
                    </div>
                    {video.duration && (
                      <div className="absolute bottom-3 right-3 bg-black/90 text-white px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 backdrop-blur-sm">
                        <Clock className="w-4 h-4" />
                        {video.duration}
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6 relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rewd-red to-red-600"></div>
                    <Badge variant="outline" className="mb-3 text-xs capitalize border-rewd-red/50 text-rewd-red bg-red-950/30">
                      {t(categories.find(c => c.value === video.category)?.label || { en: video.category, sv: video.category })}
                    </Badge>
                    <h3 className="font-bold mb-2 line-clamp-2 group-hover:text-rewd-red transition-colors duration-300 text-lg text-white">
                      {video.title || 'REWD Beatbox Performance'}
                    </h3>
                    {video.description && (
                      <p className="text-gray-300 text-sm line-clamp-2">
                        {video.description}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Video Player Modal */}
      <Dialog open={!!selectedVideo} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl w-full">
          <DialogHeader>
            <DialogTitle>{selectedVideo?.title}</DialogTitle>
            {selectedVideo?.description && (
              <DialogDescription>{selectedVideo.description}</DialogDescription>
            )}
          </DialogHeader>
          {selectedVideo && (
            <div className="aspect-video w-full">
              <iframe
                src={getYouTubeEmbedUrl(selectedVideo.youtubeId)}
                title={selectedVideo.title}
                className="w-full h-full rounded"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      <BackToTop />
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}