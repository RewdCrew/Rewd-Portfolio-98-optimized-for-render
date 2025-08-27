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

  const featuredVideos = filteredVideos.filter((v: Video) => v.featured).slice(0, 3);
  const regularVideos = filteredVideos.filter((v: Video) => !v.featured);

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
    <div className="min-h-screen bg-white">
      <SEOHead 
        title={t({ en: 'Video Showcase - REWD Beatboxing Performances', sv: 'Videovisning - REWD Beatbox-föreställningar' })}
        description={t({ 
          en: 'Watch REWD\'s best beatboxing performances, tutorials, and behind-the-scenes content. Experience the artistry of Sweden\'s premier beatboxer.',
          sv: 'Titta på REWDs bästa beatbox-föreställningar, tutorials och behind-the-scenes-innehåll. Upplev konstnärligheten hos Sveriges främsta beatboxer.'
        })}
      />
      <Navigation />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-rewd-black to-gray-900 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">
              {t({ en: 'Video Showcase', sv: 'Videovisning' })}
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              {t({ 
                en: 'Experience the artistry of REWD through performances, tutorials, and exclusive behind-the-scenes content.',
                sv: 'Upplev REWDs konstnärskap genom föreställningar, tutorials och exklusivt behind-the-scenes-innehåll.'
              })}
            </p>
          </div>
        </section>

        {/* Controls */}
        <section className="py-8 bg-gray-50 border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-gray-600" />
                  <span className="font-medium text-gray-700">
                    {t({ en: 'Category:', sv: 'Kategori:' })}
                  </span>
                </div>
                
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[200px]" data-testid="select-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {t(category.label)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  {t({ en: 'View:', sv: 'Vy:' })}
                </span>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  data-testid="button-grid-view"
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  data-testid="button-list-view"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Videos */}
        {featuredVideos.length > 0 && (
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-6">
                  {t({ en: 'Featured Videos', sv: 'Utvalda Videor' })}
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  {t({ 
                    en: 'REWD\'s most popular and impactful performances.',
                    sv: 'REWDs mest populära och imponerande föreställningar.'
                  })}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {featuredVideos.map((video: Video) => (
                  <Card key={video.id} className="shadow-xl overflow-hidden group cursor-pointer">
                    <div 
                      className="relative aspect-video bg-gray-100"
                      onClick={() => setSelectedVideo(video)}
                    >
                      <img 
                        src={video.thumbnailUrl || getYouTubeThumbnail(video.youtubeId)} 
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                        <div className="w-16 h-16 bg-rewd-red rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Play className="w-8 h-8 text-white ml-1" />
                        </div>
                      </div>
                      {video.duration && (
                        <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-sm flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {video.duration}
                        </div>
                      )}
                    </div>
                    <CardContent className="p-6">
                      <Badge variant="outline" className="mb-3 capitalize">
                        {t(categories.find(c => c.value === video.category)?.label || { en: video.category, sv: video.category })}
                      </Badge>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-rewd-red transition-colors">
                        {video.title}
                      </h3>
                      {video.description && (
                        <p className="text-gray-600 line-clamp-3">
                          {video.description}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Video Gallery */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">
                {t({ en: 'All Videos', sv: 'Alla Videor' })}
              </h2>
            </div>

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {regularVideos.map((video: Video) => (
                  <Card key={video.id} className="shadow-lg overflow-hidden group cursor-pointer">
                    <div 
                      className="relative aspect-video bg-gray-100"
                      onClick={() => setSelectedVideo(video)}
                    >
                      <img 
                        src={video.thumbnailUrl || getYouTubeThumbnail(video.youtubeId)} 
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                        <div className="w-12 h-12 bg-rewd-red rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                          <Play className="w-6 h-6 text-white ml-0.5" />
                        </div>
                      </div>
                      {video.duration && (
                        <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {video.duration}
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <Badge variant="outline" className="mb-2 text-xs capitalize">
                        {t(categories.find(c => c.value === video.category)?.label || { en: video.category, sv: video.category })}
                      </Badge>
                      <h3 className="font-bold mb-1 line-clamp-2 group-hover:text-rewd-red transition-colors">
                        {video.title}
                      </h3>
                      {video.description && (
                        <p className="text-gray-600 text-sm line-clamp-2">
                          {video.description}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {regularVideos.map((video: Video) => (
                  <Card key={video.id} className="shadow-lg overflow-hidden group cursor-pointer">
                    <CardContent className="p-0">
                      <div 
                        className="flex items-center gap-6 p-6"
                        onClick={() => setSelectedVideo(video)}
                      >
                        <div className="relative w-32 aspect-video bg-gray-100 rounded overflow-hidden flex-shrink-0">
                          <img 
                            src={video.thumbnailUrl || getYouTubeThumbnail(video.youtubeId)} 
                            alt={video.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                            <div className="w-8 h-8 bg-rewd-red rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <Play className="w-4 h-4 text-white ml-0.5" />
                            </div>
                          </div>
                          {video.duration && (
                            <div className="absolute bottom-1 right-1 bg-black/80 text-white px-1 py-0.5 rounded text-xs flex items-center gap-1">
                              <Clock className="w-2.5 h-2.5" />
                              {video.duration}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex-grow">
                          <div className="flex items-start justify-between mb-2">
                            <Badge variant="outline" className="capitalize">
                              {t(categories.find(c => c.value === video.category)?.label || { en: video.category, sv: video.category })}
                            </Badge>
                          </div>
                          <h3 className="text-xl font-bold mb-2 group-hover:text-rewd-red transition-colors">
                            {video.title}
                          </h3>
                          {video.description && (
                            <p className="text-gray-600 line-clamp-2">
                              {video.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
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
      <Footer />
    </div>
  );
}