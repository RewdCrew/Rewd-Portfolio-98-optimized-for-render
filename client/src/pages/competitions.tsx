import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Calendar, MapPin, Trophy, Play, ExternalLink, Filter } from 'lucide-react';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { BackToTop } from '@/components/back-to-top';
import { SEOHead } from '@/components/seo-head';
import { LazyImage } from '@/components/lazy-image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/hooks/use-language';
import type { Competition } from '@shared/schema';

export default function CompetitionsPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');

  const { data: competitions = [], isLoading } = useQuery<Competition[]>({
    queryKey: ['/api/competitions'],
  });

  const categories = [
    { value: 'all', label: { en: 'All Categories', sv: 'Alla Kategorier' } },
    { value: 'national', label: { en: 'National', sv: 'Nationella' } },
    { value: 'international', label: { en: 'International', sv: 'Internationella' } },
    { value: 'online', label: { en: 'Online', sv: 'Online' } },
  ];

  const years = [
    { value: 'all', label: { en: 'All Years', sv: 'Alla År' } },
    { value: '2023', label: '2023' },
    { value: '2022', label: '2022' },
    { value: '2021', label: '2021' },
    { value: '2020', label: '2020' },
  ];

  const filteredCompetitions = competitions.filter((competition) => {
    const categoryMatch = selectedCategory === 'all' || competition.category === selectedCategory;
    const yearMatch = selectedYear === 'all' || new Date(competition.date).getFullYear().toString() === selectedYear;
    return categoryMatch && yearMatch;
  });

  const featuredCompetitions = filteredCompetitions.filter((c) => c.featured);
  const regularCompetitions = filteredCompetitions.filter((c) => !c.featured);

  const getResultBadgeVariant = (result: string) => {
    if (result.toLowerCase().includes('winner') || result.toLowerCase().includes('champion')) {
      return 'default';
    }
    if (result.toLowerCase().includes('runner') || result.toLowerCase().includes('second')) {
      return 'secondary';
    }
    return 'outline';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const locale = t({ en: 'en-US', sv: 'sv-SE' });
    return date.toLocaleDateString(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <main className="pt-20">
          <div className="container mx-auto px-4 py-20">
            <div className="text-center">
              <div className="animate-spin w-12 h-12 border-4 border-rewd-red border-t-transparent rounded-full mx-auto mb-4"></div>
              <p>{t({ en: 'Loading competitions...', sv: 'Laddar tävlingar...' })}</p>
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
        title={t({ en: 'Competition Timeline - REWD\'s Achievements', sv: 'Tävlingstidslinje - REWDs Prestationer' })}
        description={t({ 
          en: 'Explore REWD\'s competition journey and achievements in beatboxing. From national championships to international competitions.',
          sv: 'Utforska REWDs tävlingsresa och prestationer inom beatboxing. Från nationella mästerskap till internationella tävlingar.'
        })}
      />
      <Navigation />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-rewd-black to-gray-900 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">
              {t({ en: 'Competition Timeline', sv: 'Tävlingstidslinje' })}
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              {t({ 
                en: 'Follow REWD\'s journey through the world of competitive beatboxing, from local battles to international championships.',
                sv: 'Följ REWDs resa genom den konkurrensutsatta beatbox-världen, från lokala battles till internationella mästerskap.'
              })}
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 bg-gray-50 border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-600" />
                <span className="font-medium text-gray-700">
                  {t({ en: 'Filter Results:', sv: 'Filtrera Resultat:' })}
                </span>
              </div>
              
              <div className="flex gap-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[180px]" data-testid="select-category">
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

                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="w-[140px]" data-testid="select-year">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {years.map((year) => (
                      <SelectItem key={year.value} value={year.value}>
                        {typeof year.label === 'string' ? year.label : t(year.label)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Competitions */}
        {featuredCompetitions.length > 0 && (
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-6">
                  {t({ en: 'Major Championships', sv: 'Stora Mästerskap' })}
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  {t({ 
                    en: 'REWD\'s most significant competition achievements and breakthrough moments.',
                    sv: 'REWDs mest betydelsefulla tävlingsprestationer och genombrott.'
                  })}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredCompetitions.map((competition: Competition) => (
                  <Card key={competition.id} className="shadow-xl overflow-hidden">
                    {competition.imageUrl && (
                      <div className="aspect-video bg-gray-100">
                        <LazyImage 
                          src={competition.imageUrl} 
                          alt={competition.title}
                          className="w-full h-full object-cover"
                          placeholder="Loading competition image..."
                        />
                      </div>
                    )}
                    <CardContent className="p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <Badge 
                            variant={getResultBadgeVariant(competition.result)}
                            className="mb-3"
                          >
                            {competition.result}
                          </Badge>
                          <h3 className="text-2xl font-bold mb-2">{competition.title}</h3>
                        </div>
                        <Badge variant="outline" className="capitalize">
                          {competition.category}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 text-gray-600 mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(competition.date)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{competition.location}</span>
                        </div>
                      </div>

                      {competition.description && (
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          {competition.description}
                        </p>
                      )}

                      <div className="flex gap-3">
                        {competition.videoUrl && (
                          <Button 
                            variant="outline"
                            onClick={() => window.open(competition.videoUrl!, '_blank')}
                            className="flex items-center gap-2"
                            data-testid={`button-watch-video-${competition.id}`}
                          >
                            <Play className="w-4 h-4" />
                            {t({ en: 'Watch Video', sv: 'Titta på Video' })}
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Regular Competitions Timeline */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">
                {t({ en: 'Competition History', sv: 'Tävlingshistorik' })}
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                {t({ 
                  en: 'A complete timeline of REWD\'s competitive beatboxing journey.',
                  sv: 'En komplett tidslinje över REWDs konkurrensutsatta beatbox-resa.'
                })}
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-6">
                {regularCompetitions.map((competition, index) => (
                  <div key={competition.id} className="relative">
                    {/* Timeline Line */}
                    {index < regularCompetitions.length - 1 && (
                      <div className="absolute left-6 top-20 w-0.5 h-20 bg-gray-300 z-0"></div>
                    )}
                    
                    <Card className="shadow-lg relative z-10">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-6">
                          {/* Timeline Dot */}
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-full bg-rewd-red flex items-center justify-center">
                              <Trophy className="w-6 h-6 text-white" />
                            </div>
                          </div>

                          {/* Content */}
                          <div className="flex-grow">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="text-xl font-bold mb-1">{competition.title}</h3>
                                <div className="flex items-center gap-4 text-gray-600 text-sm">
                                  <span className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    {formatDate(competition.date)}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" />
                                    {competition.location}
                                  </span>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Badge 
                                  variant={getResultBadgeVariant(competition.result)}
                                >
                                  {competition.result}
                                </Badge>
                                <Badge variant="outline" className="capitalize">
                                  {competition.category}
                                </Badge>
                              </div>
                            </div>

                            {competition.description && (
                              <p className="text-gray-700 mb-4 leading-relaxed">
                                {competition.description}
                              </p>
                            )}

                            {(competition.videoUrl || competition.imageUrl) && (
                              <div className="flex gap-3">
                                {competition.videoUrl && (
                                  <Button 
                                    variant="outline" 
                                    size="sm"
                                    onClick={() => window.open(competition.videoUrl!, '_blank')}
                                    className="flex items-center gap-2"
                                    data-testid={`button-watch-video-${competition.id}`}
                                  >
                                    <Play className="w-4 h-4" />
                                    {t({ en: 'Watch', sv: 'Titta' })}
                                  </Button>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-rewd-black text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              {t({ en: 'Ready to Compete?', sv: 'Redo att Tävla?' })}
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              {t({ 
                en: 'Book REWD for your next beatbox battle, competition, or event and experience championship-level performance.',
                sv: 'Boka REWD för din nästa beatbox-battle, tävling eller evenemang och upplev prestationer på mästarskapsnivå.'
              })}
            </p>
            <Button 
              onClick={() => window.location.href = '/booking'}
              className="bg-rewd-red hover:bg-red-700 text-white px-8 py-3 text-lg"
              data-testid="button-book-rewd"
            >
              {t({ en: 'Book REWD', sv: 'Boka REWD' })}
            </Button>
          </div>
        </section>
      </main>

      <BackToTop />
      <Footer />
    </div>
  );
}