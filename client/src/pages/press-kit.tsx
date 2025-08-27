import { useState } from 'react';
import { Download, Camera, FileText, Music, Video, Award, Users, Calendar } from 'lucide-react';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { BackToTop } from '@/components/back-to-top';
import { SEOHead } from '@/components/seo-head';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/hooks/use-language';

export default function PressKitPage() {
  const { t } = useLanguage();
  const [downloadingAsset, setDownloadingAsset] = useState<string | null>(null);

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
      title: { en: 'Swedish Beatbox Champion', sv: 'Svensk Beatbox-mästare' },
      year: '2023',
      category: { en: 'National Championship', sv: 'Nationellt Mästerskap' }
    },
    { 
      title: { en: 'Grand Beatbox Battle Semifinalist', sv: 'Grand Beatbox Battle Semifinalist' },
      year: '2022',
      category: { en: 'International Competition', sv: 'Internationell Tävling' }
    },
    { 
      title: { en: 'Beatbox Battle World Champion', sv: 'Beatbox Battle Världsmästare' },
      year: '2021',
      category: { en: 'World Championship', sv: 'Världsmästerskap' }
    },
  ];

  const technicalRequirements = [
    {
      category: { en: 'Technical Requirements', sv: 'Tekniska Krav' },
      requirements: [
        { en: 'Coming soon', sv: 'Kommer snart' }
      ]
    }
  ];

  const pressPhotos = [
    {
      id: 1,
      title: { en: 'REWD Professional Portrait', sv: 'REWD Professionell Porträtt' },
      description: { en: 'Professional studio portrait for media use', sv: 'Professionell studioporträtt för mediaanvändning' },
      url: new URL('@assets/_DSC1805_WEBB_1755701336935.jpg', import.meta.url).href,
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Maria G Nilsson'
    },
    {
      id: 2,
      title: { en: 'REWD Performance Shot', sv: 'REWD Föreställningsbild' },
      description: { en: 'Dynamic performance photography', sv: 'Dynamisk föreställningsfotografering' },
      url: new URL('@assets/_DSC8111_WEBB_1755701524770.jpg', import.meta.url).href,
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Maria G Nilsson'
    },
    {
      id: 3,
      title: { en: 'REWD Action Shot', sv: 'REWD Actionbild' },
      description: { en: 'Beatboxing in action - stage performance', sv: 'Beatboxing i aktion - scenföreställning' },
      url: new URL('@assets/DSC_6158_1755701501054.jpg', import.meta.url).href,
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Chrestian Willhans'
    },
    {
      id: 4,
      title: { en: 'REWD Live Performance', sv: 'REWD Live-föreställning' },
      description: { en: 'Live performance capture', sv: 'Live-föreställningsfoto' },
      url: new URL('@assets/DSC_6541_WEBB (1)_1755701556126.jpg', import.meta.url).href,
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Maria G Nilsson'
    },
    {
      id: 5,
      title: { en: 'REWD Stage Presence', sv: 'REWD Scennärvaro' },
      description: { en: 'Commanding stage presence during performance', sv: 'Kommenderande scennärvaro under föreställning' },
      url: new URL('@assets/DSC_6557_WEBB_1756159207751.jpg', import.meta.url).href,
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Maria G Nilsson'
    },
    {
      id: 6,
      title: { en: 'REWD Artistic Shot', sv: 'REWD Konstnärlig Bild' },
      description: { en: 'Artistic photography for promotional use', sv: 'Konstnärlig fotografering för marknadsföringsändamål' },
      url: new URL('@assets/AfterlightImage_1755701546458.jpeg', import.meta.url).href,
      resolution: 'High-res',
      format: 'JPEG',
      photographer: 'Yanal'
    },
    {
      id: 7,
      title: { en: 'REWD Competition Photo', sv: 'REWD Tävlingsfoto' },
      description: { en: 'Competition performance photography', sv: 'Tävlingsföreställningsfotografering' },
      url: new URL('@assets/rewd-1_1755701488976.jpg', import.meta.url).href,
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Jens Rydén'
    },
    {
      id: 8,
      title: { en: 'REWD Championship Shot', sv: 'REWD Mästerskapsbild' },
      description: { en: 'Championship tournament photography', sv: 'Mästerskapsturnering fotografering' },
      url: new URL('@assets/rewd-3 (1)_1755701492531.jpg', import.meta.url).href,
      resolution: 'High-res',
      format: 'JPG',
      photographer: 'Jens Rydén'
    },
    {
      id: 9,
      title: { en: 'REWD Backstage', sv: 'REWD Backstage' },
      description: { en: 'Behind-the-scenes photography', sv: 'Bakom kulisserna-fotografering' },
      url: new URL('@assets/IMG_4690_1755701829353.jpeg', import.meta.url).href,
      resolution: 'High-res',
      format: 'JPEG',
      photographer: 'Yanal'
    }
  ];

  const bioVersions = [
    {
      type: { en: 'Short Bio (50 words)', sv: 'Kort Bio (50 ord)' },
      content: {
        en: 'Coming soon',
        sv: 'Kommer snart'
      }
    },
    {
      type: { en: 'Medium Bio (150 words)', sv: 'Medellång Bio (150 ord)' },
      content: {
        en: 'Coming soon',
        sv: 'Kommer snart'
      }
    },
    {
      type: { en: 'Long Bio (300+ words)', sv: 'Lång Bio (300+ ord)' },
      content: {
        en: 'Coming soon',
        sv: 'Kommer snart'
      }
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead 
        title={t({ en: 'Press Kit - REWD Professional Beatboxer', sv: 'Presskit - REWD Professionell Beatboxer' })}
        description={t({ 
          en: 'Download high-resolution photos, biographies, and technical requirements for REWD, Sweden\'s premier beatboxer. Complete press materials for media and event organizers.',
          sv: 'Ladda ner högupplösta foton, biografier och tekniska krav för REWD, Sveriges främsta beatboxer. Komplett pressmaterial för media och eventarrangörer.'
        })}
      />
      <Navigation />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-rewd-black to-gray-900 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">
              {t({ en: 'Press Kit', sv: 'Presskit' })}
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              {t({ 
                en: 'Professional media resources for journalists, event organizers, and industry professionals.',
                sv: 'Professionella medieresurser för journalister, eventarrangörer och branschfolk.'
              })}
            </p>
          </div>
        </section>

        {/* Quick Facts */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">
                {t({ en: 'Quick Facts', sv: 'Snabba Fakta' })}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: <Award className="w-8 h-8" />,
                  title: { en: 'Vice Champion', sv: 'Vice Mästare' },
                  value: '2024',
                },
                {
                  icon: <Users className="w-8 h-8" />,
                  title: { en: 'Performances', sv: 'Föreställningar' },
                  value: '50+',
                },
                {
                  icon: <Calendar className="w-8 h-8" />,
                  title: { en: 'Years Professional', sv: 'År Professionell' },
                  value: '7',
                },
                {
                  icon: <Music className="w-8 h-8" />,
                  title: { en: 'Style', sv: 'Stil' },
                  value: t({ en: 'Hip-Hop / EDM', sv: 'Hip-Hop / EDM' }),
                },
              ].map((fact, index) => (
                <Card key={index} className="text-center shadow-lg">
                  <CardContent className="p-6">
                    <div className="text-rewd-red mb-4 flex justify-center">{fact.icon}</div>
                    <h3 className="text-lg font-bold mb-2">{t(fact.title)}</h3>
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
              <TabsList className="grid w-full grid-cols-1 md:grid-cols-4 gap-2">
                <TabsTrigger value="photos" className="flex items-center gap-2" data-testid="tab-photos">
                  <Camera className="w-4 h-4" />
                  {t({ en: 'Photos', sv: 'Foton' })}
                </TabsTrigger>
                <TabsTrigger value="bio" className="flex items-center gap-2" data-testid="tab-bio">
                  <FileText className="w-4 h-4" />
                  {t({ en: 'Biography', sv: 'Biografi' })}
                </TabsTrigger>
                <TabsTrigger value="achievements" className="flex items-center gap-2" data-testid="tab-achievements">
                  <Award className="w-4 h-4" />
                  {t({ en: 'Achievements', sv: 'Prestationer' })}
                </TabsTrigger>
                <TabsTrigger value="technical" className="flex items-center gap-2" data-testid="tab-technical">
                  <Music className="w-4 h-4" />
                  {t({ en: 'Technical', sv: 'Tekniskt' })}
                </TabsTrigger>
              </TabsList>

              {/* Photos Tab */}
              <TabsContent value="photos" className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-4">
                    {t({ en: 'Press Photos', sv: 'Pressfoton' })}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {t({ 
                      en: 'High-resolution photos available for download. All photos are available for editorial use.',
                      sv: 'Högupplösta foton tillgängliga för nedladdning. Alla foton är tillgängliga för redaktionell användning.'
                    })}
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-left max-w-2xl mx-auto">
                    <p className="text-sm text-gray-700">
                      <strong>{t({ en: 'Photo Credit Required:', sv: 'Fotokreditering Krävs:' })}</strong>
                      <br />
                      {t({ 
                        en: 'When using these photos, please credit the photographer. Photo credits help support the professional photographers who capture these moments.',
                        sv: 'När du använder dessa foton, vänligen kreditera fotografen. Fotokrediteringar hjälper till att stödja de professionella fotografer som fångar dessa ögonblick.'
                      })}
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
                        <h4 className="font-bold mb-2">{t(photo.title)}</h4>
                        <p className="text-gray-600 text-sm mb-4">{t(photo.description)}</p>
                        {photo.photographer && (
                          <p className="text-xs text-gray-500 mb-3">
                            {t({ en: 'Photo by:', sv: 'Foto av:' })} {photo.photographer}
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
                            ? t({ en: 'Downloading...', sv: 'Laddar ner...' })
                            : t({ en: 'Download', sv: 'Ladda ner' })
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
                  <h3 className="text-2xl font-bold mb-4">
                    {t({ en: 'Biography Versions', sv: 'Biografiversioner' })}
                  </h3>
                  <p className="text-gray-600">
                    {t({ 
                      en: 'Choose from different length biographies depending on your needs.',
                      sv: 'Välj mellan biografier av olika längd beroende på dina behov.'
                    })}
                  </p>
                </div>

                <div className="space-y-6">
                  {bioVersions.map((bio, index) => (
                    <Card key={index} className="shadow-lg">
                      <CardHeader>
                        <CardTitle className="flex justify-between items-center">
                          {t(bio.type)}
                          <Button 
                            variant="outline"
                            onClick={() => {
                              navigator.clipboard.writeText(t(bio.content));
                            }}
                            data-testid={`button-copy-bio-${index}`}
                          >
                            {t({ en: 'Copy Text', sv: 'Kopiera Text' })}
                          </Button>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="whitespace-pre-line text-gray-700 leading-relaxed">
                          {t(bio.content)}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Achievements Tab */}
              <TabsContent value="achievements" className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-4">
                    {t({ en: 'Competition Results & Awards', sv: 'Tävlingsresultat & Utmärkelser' })}
                  </h3>
                </div>

                <div className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <Card key={index} className="shadow-lg">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-xl font-bold text-rewd-red mb-2">
                              {t(achievement.title)}
                            </h4>
                            <p className="text-gray-600">{t(achievement.category)}</p>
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
                  <h3 className="text-2xl font-bold mb-4">
                    {t({ en: 'Technical Requirements', sv: 'Tekniska Krav' })}
                  </h3>
                  <p className="text-gray-600">
                    {t({ 
                      en: 'Event organizers can use this information to ensure optimal performance conditions.',
                      sv: 'Eventarrangörer kan använda denna information för att säkerställa optimala föreställningsförhållanden.'
                    })}
                  </p>
                </div>

                <div className="space-y-8">
                  {technicalRequirements.map((category, index) => (
                    <Card key={index} className="shadow-lg">
                      <CardHeader>
                        <CardTitle>{t(category.category)}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {category.requirements.map((requirement, reqIndex) => (
                            <li key={reqIndex} className="flex items-start">
                              <span className="text-rewd-red mr-3 mt-1">•</span>
                              <span>{t(requirement)}</span>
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
                      {t({ en: 'Contact for Technical Consultation', sv: 'Kontakt för Teknisk Konsultation' })}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">
                      {t({ 
                        en: 'For venues with specific technical limitations or questions about equipment, please contact us at least 48 hours before the event.',
                        sv: 'För lokaler med specifika tekniska begränsningar eller frågor om utrustning, vänligen kontakta oss minst 48 timmar före evenemanget.'
                      })}
                    </p>
                    <Button 
                      onClick={() => window.location.href = '/#contact'}
                      className="bg-rewd-red hover:bg-red-700"
                      data-testid="button-contact-technical"
                    >
                      {t({ en: 'Contact Technical Team', sv: 'Kontakta Tekniskt Team' })}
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