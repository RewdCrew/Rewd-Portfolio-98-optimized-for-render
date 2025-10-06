import { useState, useEffect } from 'react';
import { Download, Camera, FileText, Music, Video, Award, Users, Calendar, Lock } from 'lucide-react';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { BackToTop } from '@/components/back-to-top';
import { SEOHead } from '@/components/seo-head';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/hooks/use-language';

export default function PressKitPage() {
  const { t } = useLanguage();
  const [downloadingAsset, setDownloadingAsset] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Check if already authenticated
  useEffect(() => {
    const auth = localStorage.getItem('presskit_authenticated');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'presskit-access') {
      localStorage.setItem('presskit_authenticated', 'true');
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect password');
    }
  };

  const handleDownload = async (url: string, filename: string) => {
    setDownloadingAsset(filename);
    try {
      // Simulate download - in real implementation, this would be actual file downloads
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Create download link
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setDownloadingAsset(null);
    }
  };

  const achievements = [
    { 
      title: 'presskit.achievements.comingSoon',
      year: '',
      category: 'presskit.achievements.comingSoon'
    }
  ];

  const technicalRequirements = [
    {
      category: 'presskit.technical.categoryTitle',
      requirements: [
        'presskit.technical.comingSoon'
      ]
    }
  ];

  const pressPhotos = [
    {
      id: 1,
      title: 'presskit.photos.photo1.title',
      description: 'presskit.photos.photo1.description',
      url: '/assets/_DSC1805_WEBB_1755701336935.jpg',
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Maria G Nilsson'
    },
    {
      id: 2,
      title: 'presskit.photos.photo2.title',
      description: 'presskit.photos.photo2.description',
      url: '/assets/_DSC8111_WEBB_1755701524770.jpg',
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Maria G Nilsson'
    },
    {
      id: 3,
      title: 'presskit.photos.photo3.title',
      description: 'presskit.photos.photo3.description',
      url: '/assets/DSC_6158_1755701501054.jpg',
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Chrestian Willhans'
    },
    {
      id: 4,
      title: 'presskit.photos.photo4.title',
      description: 'presskit.photos.photo4.description',
      url: '/assets/DSC_6541_WEBB (1)_1755701556126.jpg',
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Maria G Nilsson'
    },
    {
      id: 5,
      title: 'presskit.photos.photo5.title',
      description: 'presskit.photos.photo5.description',
      url: '/assets/DSC_6557_WEBB_1756159207751.jpg',
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Maria G Nilsson'
    },
    {
      id: 6,
      title: 'presskit.photos.photo6.title',
      description: 'presskit.photos.photo6.description',
      url: '/assets/AfterlightImage_1755701546458.jpeg',
      resolution: 'High-res',
      format: 'JPEG',
      photographer: 'Yanal'
    },
    {
      id: 7,
      title: 'presskit.photos.photo7.title',
      description: 'presskit.photos.photo7.description',
      url: '/assets/rewd-1_1755701488976.jpg',
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Jens Rydén'
    },
    {
      id: 8,
      title: 'presskit.photos.photo8.title',
      description: 'presskit.photos.photo8.description',
      url: '/assets/rewd-3 (1)_1755701492531.jpg',
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Jens Rydén'
    },
    {
      id: 9,
      title: 'presskit.photos.photo9.title',
      description: 'presskit.photos.photo9.description',
      url: '/assets/IMG_4690_1755701829353.jpeg',
      resolution: 'High-res',
      format: 'JPEG',
      photographer: 'Yanal'
    }
  ];

  const bioVersions = [
    {
      type: 'presskit.bio.short',
      content: 'presskit.bio.comingSoon'
    },
    {
      type: 'presskit.bio.medium',
      content: 'presskit.bio.comingSoon'
    },
    {
      type: 'presskit.bio.long',
      content: 'presskit.bio.comingSoon'
    }
  ];

  // Show password gate if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background dark:bg-rewd-black">
        <SEOHead 
          title="Press Kit Access"
          description="Access to REWD's press kit"
        />
        <Navigation />
        
        <main className="pt-20">
          <div className="container mx-auto px-4 max-w-md py-20">
            <Card className="shadow-2xl">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-rewd-red rounded-full flex items-center justify-center mb-4">
                  <Lock className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold">Press Kit Access</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-gray-700">
                  <p className="leading-relaxed">
                    Access to the press kit is available upon request. Please email me and specify how you plan to use the materials.
                  </p>
                </div>
                
                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium mb-2">
                      Password
                    </label>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter access password"
                      className="w-full"
                      data-testid="presskit-password-input"
                    />
                    {error && (
                      <p className="text-red-600 text-sm mt-2" data-testid="presskit-error">
                        {error}
                      </p>
                    )}
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-rewd-red hover:bg-red-700"
                    data-testid="presskit-submit-button"
                  >
                    Access Press Kit
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </main>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background dark:bg-rewd-black">
      <SEOHead 
        title={t('presskit.title')}
        description={t('presskit.subtitle')}
      />
      <Navigation />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-rewd-black to-gray-900 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">
              {t('presskit.heading')}
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              {t('presskit.description')}
            </p>
          </div>
        </section>

        {/* Quick Facts */}
        <section className="py-16 bg-background dark:bg-rewd-black">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">
                {t('presskit.quickFacts')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: <Award className="w-8 h-8" />,
                  title: 'presskit.facts.viceChampion',
                  value: '2024',
                },
                {
                  icon: <Users className="w-8 h-8" />,
                  title: 'presskit.facts.performances',
                  value: '50+',
                },
                {
                  icon: <Calendar className="w-8 h-8" />,
                  title: 'presskit.facts.yearsProfessional',
                  value: '7',
                },
                {
                  icon: <Music className="w-8 h-8" />,
                  title: 'presskit.facts.style',
                  value: t('presskit.facts.styleValue'),
                },
              ].map((fact, index) => (
                <Card key={index} className="text-center shadow-lg">
                  <CardContent className="p-6">
                    <div className="text-rewd-red mb-4 flex justify-center">{fact.icon}</div>
                    <h3 className="text-lg font-bold mb-2 text-card-foreground">{typeof fact.title === 'string' ? t(fact.title) : t(fact.title)}</h3>
                    <p className="text-2xl font-bold text-rewd-red">{fact.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="photos" className="space-y-8">
              <TabsList className="grid w-full grid-cols-1 md:grid-cols-4 gap-3 h-auto p-2">
                <TabsTrigger value="photos" className="flex items-center justify-center gap-2 py-3" data-testid="tab-photos">
                  <Camera className="w-4 h-4" />
                  <span className="whitespace-nowrap">{t('presskit.tabs.photos')}</span>
                </TabsTrigger>
                <TabsTrigger value="bio" className="flex items-center justify-center gap-2 py-3" data-testid="tab-bio">
                  <FileText className="w-4 h-4" />
                  <span className="whitespace-nowrap">{t('presskit.tabs.biography')}</span>
                </TabsTrigger>
                <TabsTrigger value="achievements" className="flex items-center justify-center gap-2 py-3" data-testid="tab-achievements">
                  <Award className="w-4 h-4" />
                  <span className="whitespace-nowrap">{t('presskit.tabs.achievements')}</span>
                </TabsTrigger>
                <TabsTrigger value="technical" className="flex items-center justify-center gap-2 py-3" data-testid="tab-technical">
                  <Music className="w-4 h-4" />
                  <span className="whitespace-nowrap">{t('presskit.tabs.technical')}</span>
                </TabsTrigger>
              </TabsList>

              {/* Photos Tab */}
              <TabsContent value="photos" className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-xl md:text-2xl font-bold mb-4">
                    {t('presskit.photos.title')}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 mb-4 px-4">
                    {t('presskit.photos.description')}
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 md:p-6 text-left max-w-2xl mx-auto">
                    <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                      <strong className="block mb-2">{t('presskit.photos.creditRequired')}</strong>
                      {t('presskit.photos.creditDescription')}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {pressPhotos.map((photo) => (
                    <Card key={photo.id} className="shadow-lg overflow-hidden">
                      <div className="aspect-square bg-gray-100">
                        <img 
                          src={photo.url} 
                          alt={t(photo.title)}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h4 className="font-bold mb-2">{t(`presskit.photos.photo${photo.id}.title`)}</h4>
                        <p className="text-gray-600 text-sm mb-4">{t(`presskit.photos.photo${photo.id}.description`)}</p>
                        {photo.photographer && (
                          <p className="text-xs text-gray-500 mb-3">
                            {t('presskit.photos.photoBy')} {photo.photographer}
                          </p>
                        )}
                        <div className="flex justify-between items-center mb-4">
                          <Badge variant="outline">{photo.resolution}</Badge>
                          <Badge variant="outline">{photo.format}</Badge>
                        </div>
                        <Button 
                          onClick={() => handleDownload(photo.url, `REWD_${photo.id}.jpg`)}
                          disabled={downloadingAsset === `REWD_${photo.id}.jpg`}
                          className="w-full bg-rewd-red hover:bg-red-700"
                          data-testid={`button-download-photo-${photo.id}`}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          {downloadingAsset === `REWD_${photo.id}.jpg` 
                            ? t('common.loading')
                            : t('presskit.photos.download')
                          }
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Biography Tab */}
              <TabsContent value="bio" className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-xl md:text-2xl font-bold mb-4">
                    {t('presskit.bio.title')}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 px-4">
                    {t('presskit.bio.description')}
                  </p>
                </div>

                <div className="space-y-6">
                  {bioVersions.map((bio, index) => (
                    <Card key={index} className="shadow-lg">
                      <CardHeader>
                        <CardTitle className="flex justify-between items-center">
                          {index === 0 ? t('presskit.bio.short') : index === 1 ? t('presskit.bio.medium') : t('presskit.bio.long')}
                          <Button 
                            variant="outline"
                            onClick={() => {
                              navigator.clipboard.writeText(t(bio.content));
                            }}
                            data-testid={`button-copy-bio-${index}`}
                          >
                            {t('presskit.bio.copyText')}
                          </Button>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="whitespace-pre-line text-gray-700 leading-relaxed">
                          {t('presskit.bio.comingSoon')}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Achievements Tab */}
              <TabsContent value="achievements" className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-xl md:text-2xl font-bold mb-4">
                    {t('presskit.achievements.title')}
                  </h3>
                </div>

                <div className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <Card key={index} className="shadow-lg">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-xl font-bold text-rewd-red mb-2">
                              {t('presskit.achievements.comingSoon')}
                            </h4>
                            <p className="text-gray-600">{t('presskit.achievements.comingSoon')}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold">{achievement.year}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Technical Tab */}
              <TabsContent value="technical" className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-xl md:text-2xl font-bold mb-4">
                    {t('presskit.technical.title')}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 px-4">
                    {t('presskit.technical.description')}
                  </p>
                </div>

                <div className="space-y-8">
                  {technicalRequirements.map((category, index) => (
                    <Card key={index} className="shadow-lg">
                      <CardHeader>
                        <CardTitle>{t('presskit.technical.categoryTitle')}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {category.requirements.map((requirement, reqIndex) => (
                            <li key={reqIndex} className="flex items-start">
                              <span className="text-rewd-red mr-3 mt-1">•</span>
                              <span>{t('presskit.technical.comingSoon')}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="shadow-lg bg-gray-50">
                  <CardHeader>
                    <CardTitle className="text-rewd-red">
                      {t('presskit.technical.contactTitle')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">
                      {t('presskit.technical.contactDescription')}
                    </p>
                    <Button 
                      onClick={() => window.location.href = '/#contact'}
                      className="bg-rewd-red hover:bg-red-700"
                      data-testid="button-contact-technical"
                    >
                      {t('presskit.technical.contactButton')}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <BackToTop />
      <Footer />
    </div>
  );
}