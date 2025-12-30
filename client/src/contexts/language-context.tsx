import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'sv' | 'es' | 'fr' | 'de' | 'pt' | 'ja' | 'ru' | 'zh' | 'pirate';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

interface LanguageProviderProps {
  children: React.ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    // Load saved language from localStorage
    const savedLang = localStorage.getItem('rewd-language') as Language;
    if (savedLang && ['en', 'sv', 'es', 'fr', 'de', 'pt', 'ja', 'ru', 'zh', 'pirate'].includes(savedLang)) {
      setLanguageState(savedLang);
    } else {
      // Detect browser language
      const browserLang = navigator.language.split('-')[0] as Language;
      if (['en', 'sv', 'es', 'fr', 'de', 'pt', 'ja', 'ru', 'zh', 'pirate'].includes(browserLang)) {
        setLanguageState(browserLang);
      }
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('rewd-language', lang);
  };

  const t = (key: string): string => {
    return getTranslation(key, language);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Translation data
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'navigation.about': 'About',
    'navigation.portfolio': 'Portfolio',
    'navigation.performances': 'Performances',
    'navigation.videos': 'Videos',
    'navigation.competitions': 'Competitions',
    'navigation.pressKit': 'Press Kit',
    'navigation.booking': 'Booking',
    'navigation.reviews': 'Reviews',
    'navigation.merch': 'Apparel',
    
    // Hero Section
    'hero.name': 'Vincent Söder Willhans',
    'hero.title': "Sweden's Top Beatboxer | Vice-Champion 2024",
    'hero.cta': 'Discover His Journey',
    
    // About Section
    'about.title': 'About REWD',
    'about.subtitle': 'The Voice Behind the Beat',
    'about.content': 'Vincent Söder Willhans, known as REWD, is Sweden\'s premier beatboxer and a rising star in the international beatboxing scene. With his unique style and incredible vocal range, REWD has captivated audiences across Europe and beyond.',
    'about.achievements.title': 'Achievements',
    'about.achievements.1': 'Swedish Beatbox Champion',
    'about.achievements.2': 'European Championship Finalist',
    'about.achievements.3': 'International Competition Winner',
    
    // Portfolio Section
    'portfolio.title': 'Portfolio',
    'portfolio.subtitle': 'A collection of his best performances and moments',
    
    // Reviews Section
    'reviews.title': 'What People Say',
    'reviews.subtitle': 'Reviews from audiences and event organizers',
    'reviews.cta': 'Leave a Review',
    'reviews.form.name': 'Your Name',
    'reviews.form.rating': 'Rating',
    'reviews.form.comment': 'Your Review',
    'reviews.form.submit': 'Submit Review',
    'reviews.form.success': 'Thank you for your review!',
    
    // Merch/Apparel Section
    'merch.title': 'Official Merchandise',
    'merch.subtitle': 'Get notified when new merch drops',
    'merch.email.placeholder': 'Enter your email',
    'merch.email.submit': 'Notify Me',
    'merch.email.success': 'Thanks! We\'ll notify you about new merchandise.',
    'merch.newDrop': '// NEW DROP',
    'merch.apparel': 'APPAREL',
    'merch.tagline': 'wear the void. own the chaos.',
    'merch.comingSoonTagline': 'nothing lasts forever. drops coming.',
    'merch.worldwide': 'worldwide',
    'merch.limited': 'limited',
    'merch.raw': 'raw',
    'merch.loading': 'loading...',
    'merch.soon': '[SOON]',
    'merch.firstDrop': 'First Drop',
    'merch.firstDropDesc': 'tees. hoodies. the essentials.',
    'merch.signUpPrompt': 'sign up or miss out.',
    'merch.email': 'email',
    'merch.notify': 'notify',
    'merch.viewAll': 'View All',
    'merch.explore': 'explore →',
    'merch.seoTitle': 'H3X Apparel - wear the void | REWD',
    'merch.seoDescription': 'H3X exclusive streetwear. limited drops. worldwide shipping. nothing lasts forever.',
    'merch.noProducts': 'No products found',
    'merch.newsletter': 'Newsletter',
    'merch.newsletterDesc': 'first access. exclusive drops. no spam.',
    'merch.joinList': 'join the list',
    'merch.backToProducts': '← Back to products',
    'merch.addToCart': 'Add to Cart',
    'merch.outOfStock': 'Out of Stock',
    'merch.selectSize': 'Select size',
    'merch.productNotFound': 'Product not found',
    
    // Contact Section
    'contact.title': 'Get In',
    'contact.titleHighlight': 'Touch',
    'contact.workTogether': 'Let\'s Work Together',
    'contact.email': 'Email',
    'contact.availableFor': 'Available For:',
    'contact.livePerformances': 'Live Performances',
    'contact.corporateEvents': 'Corporate Events',
    'contact.musicCollaborations': 'Music Collaborations',
    'contact.competitionJudging': 'Competition Judging',
    'contact.workshopSessions': 'Workshop Sessions',
    
    // Footer
    'footer.tagline': 'Vincent Söder Willhans | Sweden\'s Top Beatboxer',
    'footer.getInTouch': 'Get in touch',
    'footer.allRightsReserved': 'All rights reserved.',
    
    // Booking Section
    'booking.title': 'Book REWD',
    'booking.subtitle': 'Bring world-class beatboxing to your event',
    'booking.form.name': 'Full Name',
    'booking.form.email': 'Email Address',
    'booking.form.phone': 'Phone Number',
    'booking.form.eventType': 'Event Type',
    'booking.form.selectEventType': 'Select event type',
    'booking.form.selectDuration': 'Select duration',
    'booking.form.locationPlaceholder': 'City, venue, or address',
    'booking.form.optional': 'Optional',
    'booking.form.descriptionPlaceholder': 'Tell me more about your event, audience, and any specific requirements...',
    'booking.form.submitting': 'Sending Request...',
    'booking.form.eventDate': 'Event Date',
    'booking.form.location': 'Event Location',
    'booking.form.duration': 'Performance Duration',
    'booking.form.customDuration': 'Custom Duration (minutes)',
    'booking.form.customDurationPlaceholder': 'Enter duration in minutes',
    'booking.form.budget': 'Budget (SEK)',
    'booking.form.description': 'Event Description',
    'booking.form.submit': 'Send Booking Request',
    'booking.form.success': 'Booking request sent! We\'ll get back to you soon.',
    'booking.form.success.title': 'Booking Request Sent!',
    'booking.form.success.description': 'Thank you for your interest! I\'ll get back to you within 24 hours.',
    'booking.form.error.title': 'Error',
    'booking.form.error.description': 'Failed to send booking request. Please try again.',
    'booking.form.eventTypes.private': 'Private Event',
    'booking.form.eventTypes.corporate': 'Corporate Event',
    'booking.form.eventTypes.festival': 'Festival/Competition',
    'booking.form.eventTypes.workshop': 'Workshop/Lesson',
    'booking.form.eventTypes.recording': 'Recording Session',
    'booking.form.eventTypes.other': 'Other',
    'booking.form.durations.30min': '30 minutes',
    'booking.form.durations.1hour': '1 hour',
    'booking.form.durations.1_5hour': '1.5 hours',
    'booking.form.durations.2hours': '2 hours',
    'booking.form.durations.3hours': '3 hours',
    'booking.form.durations.custom': 'Custom',
    'booking.confirmed.title': 'Booking Confirmed - REWD',
    'booking.confirmed.subtitle': 'Thank you for your booking request! REWD will contact you soon.',
    'booking.received.title': 'Booking Request Received!',
    'booking.received.description': 'Thank you for your interest in booking REWD! Your request has been sent and you\'ll receive a response within 24 hours.',
    'booking.received.backHome': 'Back to Home',
    'booking.hero.title': 'Book REWD',
    'booking.hero.description': 'Ready to elevate your event with world-class beatboxing? Let\'s create an unforgettable experience together.',
    'booking.request.title': 'Request a Booking',
    'booking.request.description': 'Fill out the form below and I\'ll get back to you with a custom quote within 24 hours.',
    
    // Event Types
    'event.private': 'Private Event',
    'event.corporate': 'Corporate Event',
    'event.festival': 'Festival/Concert',
    'event.competition': 'Competition/Battle',
    'event.workshop': 'Workshop/Masterclass',
    
    // Press Kit
    'presskit.title': 'Press Kit - REWD Professional Beatboxer',
    'presskit.subtitle': 'Download high-resolution photos, biographies, and technical requirements for REWD, Sweden\'s premier beatboxer. Complete press materials for media and event organizers.',
    'presskit.heading': 'Press Kit',
    'presskit.description': 'Professional media resources for journalists, event organizers, and industry professionals.',
    'presskit.quickFacts': 'Quick Facts',
    'presskit.facts.viceChampion': 'Vice Champion',
    'presskit.facts.performances': 'Performances',
    'presskit.facts.yearsProfessional': 'Years Professional',
    'presskit.facts.style': 'Style',
    'presskit.facts.styleValue': 'Hip-Hop / EDM',
    'presskit.tabs.photos': 'Photos',
    'presskit.tabs.biography': 'Biography',
    'presskit.tabs.achievements': 'Achievements',
    'presskit.tabs.technical': 'Technical',
    'presskit.photos.title': 'Press Photos',
    'presskit.photos.description': 'High-resolution photos available for download. All photos are available for editorial use.',
    'presskit.photos.creditRequired': 'Photo Credit Required:',
    'presskit.photos.creditDescription': 'When using these photos, please credit the photographer. Photo credits help support the professional photographers who capture these moments.',
    'presskit.photos.photoBy': 'Photo by:',
    'presskit.photos.download': 'Download',
    'presskit.photos.photo1.title': 'REWD Professional Portrait',
    'presskit.photos.photo1.description': 'Professional studio portrait for media use',
    'presskit.photos.photo2.title': 'REWD Performance Shot',
    'presskit.photos.photo2.description': 'Dynamic performance photography',
    'presskit.photos.photo3.title': 'REWD Action Shot',
    'presskit.photos.photo3.description': 'Beatboxing in action - stage performance',
    'presskit.photos.photo4.title': 'REWD Live Performance',
    'presskit.photos.photo4.description': 'Live performance capture',
    'presskit.photos.photo5.title': 'REWD Stage Presence',
    'presskit.photos.photo5.description': 'Commanding stage presence during performance',
    'presskit.photos.photo6.title': 'REWD Artistic Shot',
    'presskit.photos.photo6.description': 'Artistic photography for promotional use',
    'presskit.photos.photo7.title': 'REWD Competition Photo',
    'presskit.photos.photo7.description': 'Competition performance photography',
    'presskit.photos.photo8.title': 'REWD Championship Shot',
    'presskit.photos.photo8.description': 'Championship tournament photography',
    'presskit.photos.photo9.title': 'REWD Backstage',
    'presskit.photos.photo9.description': 'Behind-the-scenes photography',
    'presskit.bio.title': 'Biography Versions',
    'presskit.bio.description': 'Choose from different length biographies depending on your needs.',
    'presskit.bio.short': 'Short Bio (50 words)',
    'presskit.bio.medium': 'Medium Bio (150 words)',
    'presskit.bio.long': 'Long Bio (300+ words)',
    'presskit.bio.copyText': 'Copy Text',
    'presskit.bio.comingSoon': 'Coming soon',
    'presskit.achievements.title': 'Competition Results & Awards',
    'presskit.achievements.comingSoon': 'Coming soon',
    'presskit.technical.title': 'Technical Requirements',
    'presskit.technical.description': 'Event organizers can use this information to ensure optimal performance conditions.',
    'presskit.technical.categoryTitle': 'Technical Requirements',
    'presskit.technical.comingSoon': 'Coming soon',
    'presskit.technical.contactTitle': 'Contact for Technical Consultation',
    'presskit.technical.contactDescription': 'For venues with specific technical limitations or questions about equipment, please contact us at least 48 hours before the event.',
    'presskit.technical.contactButton': 'Contact Technical Team',
    
    // Videos
    'videos.title': 'Performance Videos',
    'videos.subtitle': 'Watch REWD in action',
    'videos.music': 'MUSIC',
    'videos.videos': 'VIDEOS',
    'videos.count': 'Videos',
    'videos.viceChampion': 'Vice-Champion',
    'videos.shows': 'Shows',
    
    // Competitions
    'competitions.title': 'Competition Timeline - REWD\'s Achievements',
    'competitions.subtitle': 'Explore REWD\'s competition journey and achievements in beatboxing. From national championships to international competitions.',
    'competitions.champion': 'CHAMPION',
    'competitions.timeline': 'TIMELINE',
    'competitions.yearsPro': 'Years Pro',
    'competitions.viceChampion': 'Vice-Champion',
    'competitions.competitions': 'Competitions',
    'competitions.battleHistory': 'BATTLE HISTORY',
    'competitions.archiveComingSoon': 'Competition Archive Coming Soon',
    'competitions.archiveDescription': 'REWD\'s complete competition timeline is being prepared. From local battles to international championships, witness the journey of Sweden\'s top beatboxer.',
    'competitions.yearsExperience': 'Years Experience',
    'competitions.stayTuned': 'Stay tuned for the complete timeline...',
    
    // Footer
    'footer.copyright': '© 2024 REWD - Vincent Söder Willhans. All rights reserved.',
    'footer.credit': 'Press photos require attribution when used.',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.retry': 'Try Again',
    'common.close': 'Close',
    'common.next': 'Next',
    'common.previous': 'Previous',
  },
  
  sv: {
    // Navigation
    'navigation.about': 'Om',
    'navigation.portfolio': 'Portfolio',
    'navigation.performances': 'Uppträdanden',
    'navigation.videos': 'Videos',
    'navigation.competitions': 'Tävlingar',
    'navigation.pressKit': 'Presskit',
    'navigation.booking': 'Bokning',
    'navigation.reviews': 'Recensioner',
    'navigation.merch': 'Kläder',
    
    // Hero Section
    'hero.name': 'Vincent Söder Willhans',
    'hero.title': 'Sveriges bästa beatboxer | Vice-mästare 2024',
    'hero.cta': 'Upptäck hans resa',
    
    // About Section
    'about.title': 'Om REWD',
    'about.subtitle': 'Rösten Bakom Beaten',
    'about.content': 'Vincent Söder Willhans, känd som REWD, är Sveriges främsta beatboxer och en stigande stjärna i den internationella beatboxing-scenen. Med sin unika stil och otroliga röstomfång har REWD fascinerat publiken över hela Europa och bortom.',
    'about.achievements.title': 'Prestationer',
    'about.achievements.1': 'Svensk Beatbox-mästare',
    'about.achievements.2': 'Europamästerskaps-finalist',
    'about.achievements.3': 'Internationell tävlingsvinnare',
    
    // Portfolio Section
    'portfolio.title': 'Portfolio',
    'portfolio.subtitle': 'En samling av hans bästa uppträdanden och ögonblick',
    
    // Reviews Section
    'reviews.title': 'Vad Folk Säger',
    'reviews.subtitle': 'Recensioner från publiken och eventarrangörer',
    'reviews.cta': 'Lämna en Recension',
    'reviews.form.name': 'Ditt Namn',
    'reviews.form.rating': 'Betyg',
    'reviews.form.comment': 'Din Recension',
    'reviews.form.submit': 'Skicka Recension',
    'reviews.form.success': 'Tack för din recension!',
    
    // Merch/Apparel Section
    'merch.title': 'Officiell Merchandise',
    'merch.subtitle': 'Få notifiering när ny merch släpps',
    'merch.email.placeholder': 'Ange din e-post',
    'merch.email.submit': 'Meddela Mig',
    'merch.email.success': 'Tack! Vi meddelar dig om ny merchandise.',
    'merch.newDrop': '// NYTT SLÄPP',
    'merch.apparel': 'KLÄDER',
    'merch.tagline': 'bär tomrummet. äg kaoset.',
    'merch.comingSoonTagline': 'inget varar för evigt. släpp kommer.',
    'merch.worldwide': 'världsomfattande',
    'merch.limited': 'begränsad',
    'merch.raw': 'rå',
    'merch.loading': 'laddar...',
    'merch.soon': '[SNART]',
    'merch.firstDrop': 'Första Släppet',
    'merch.firstDropDesc': 't-shirts. hoodies. det väsentliga.',
    'merch.signUpPrompt': 'registrera dig eller missa.',
    'merch.email': 'e-post',
    'merch.notify': 'meddela',
    'merch.viewAll': 'Visa Alla',
    'merch.explore': 'utforska →',
    'merch.seoTitle': 'H3X Kläder - bär tomrummet | REWD',
    'merch.seoDescription': 'H3X exklusiv streetwear. begränsade släpp. världsomfattande frakt. inget varar för evigt.',
    'merch.noProducts': 'Inga produkter hittades',
    'merch.newsletter': 'Nyhetsbrev',
    'merch.newsletterDesc': 'förstahand. exklusiva släpp. ingen spam.',
    'merch.joinList': 'gå med i listan',
    'merch.backToProducts': '← Tillbaka till produkter',
    'merch.addToCart': 'Lägg i Varukorg',
    'merch.outOfStock': 'Slut i Lager',
    'merch.selectSize': 'Välj storlek',
    'merch.productNotFound': 'Produkt hittades inte',
    
    // Contact Section
    'contact.title': 'Kom i',
    'contact.titleHighlight': 'Kontakt',
    'contact.workTogether': 'Låt oss Arbeta Tillsammans',
    'contact.email': 'E-post',
    'contact.availableFor': 'Tillgänglig För:',
    'contact.livePerformances': 'Live-uppträdanden',
    'contact.corporateEvents': 'Företagsevenemang',
    'contact.musicCollaborations': 'Musiksamarbeten',
    'contact.competitionJudging': 'Tävlingsdomare',
    'contact.workshopSessions': 'Workshop-sessioner',
    
    // Footer
    'footer.tagline': 'Vincent Söder Willhans | Sveriges Bästa Beatboxer',
    'footer.getInTouch': 'Kontakta oss',
    'footer.allRightsReserved': 'Alla rättigheter förbehållna.',
    
    // Booking Section
    'booking.title': 'Boka REWD',
    'booking.subtitle': 'Ta med världsklass beatboxing till ditt event',
    'booking.form.name': 'Fullständigt Namn',
    'booking.form.email': 'E-postadress',
    'booking.form.phone': 'Telefonnummer',
    'booking.form.eventType': 'Eventtyp',
    'booking.form.selectEventType': 'Välj typ av evenemang',
    'booking.form.selectDuration': 'Välj varaktighet',
    'booking.form.locationPlaceholder': 'Stad, lokal eller adress',
    'booking.form.optional': 'Valfritt',
    'booking.form.descriptionPlaceholder': 'Berätta mer om ditt evenemang, publik och eventuella specifika krav...',
    'booking.form.submitting': 'Skickar Förfrågan...',
    'booking.form.eventDate': 'Eventdatum',
    'booking.form.location': 'Eventplats',
    'booking.form.duration': 'Uppträdandets Längd',
    'booking.form.customDuration': 'Anpassad längd (minuter)',
    'booking.form.customDurationPlaceholder': 'Ange längd i minuter',
    'booking.form.budget': 'Budget (SEK)',
    'booking.form.description': 'Eventbeskrivning',
    'booking.form.submit': 'Skicka Bokningsförfrågan',
    'booking.form.success': 'Bokningsförfrågan skickad! Vi återkommer snart.',
    'booking.form.success.title': 'Bokningsförfrågan Skickad!',
    'booking.form.success.description': 'Tack för ditt intresse! Jag hör av mig inom 24 timmar.',
    'booking.form.error.title': 'Fel',
    'booking.form.error.description': 'Kunde inte skicka bokningsförfrågan. Försök igen.',
    'booking.form.eventTypes.private': 'Privat Evenemang',
    'booking.form.eventTypes.corporate': 'Företagsevenemang',
    'booking.form.eventTypes.festival': 'Festival/Tävling',
    'booking.form.eventTypes.workshop': 'Workshop/Lektion',
    'booking.form.eventTypes.recording': 'Inspelningssession',
    'booking.form.eventTypes.other': 'Annat',
    'booking.form.durations.30min': '30 minuter',
    'booking.form.durations.1hour': '1 timme',
    'booking.form.durations.1_5hour': '1,5 timme',
    'booking.form.durations.2hours': '2 timmar',
    'booking.form.durations.3hours': '3 timmar',
    'booking.form.durations.custom': 'Anpassad',
    'booking.confirmed.title': 'Bokning Bekräftad - REWD',
    'booking.confirmed.subtitle': 'Tack för din bokningsförfrågan! REWD kommer att kontakta dig snart.',
    'booking.received.title': 'Bokningsförfrågan Mottagen!',
    'booking.received.description': 'Tack för ditt intresse att boka REWD! Din förfrågan har skickats och du får svar inom 24 timmar.',
    'booking.received.backHome': 'Tillbaka till Hem',
    'booking.hero.title': 'Boka REWD',
    'booking.hero.description': 'Redo att höja ditt evenemang med beatboxing i världsklass? Låt oss skapa en oförglömlig upplevelse tillsammans.',
    'booking.request.title': 'Bokning',
    'booking.request.description': 'Fyll i formuläret nedan så hör jag av mig med en anpassad offert inom 24 timmar.',
    
    // Event Types
    'event.private': 'Privat Event',
    'event.corporate': 'Företagsevent',
    'event.festival': 'Festival/Konsert',
    'event.competition': 'Tävling/Battle',
    'event.workshop': 'Workshop/Masterclass',
    
    // Press Kit
    'presskit.title': 'Presskit - REWD Professionell Beatboxer',
    'presskit.subtitle': 'Ladda ner högupplösta foton, biografier och tekniska krav för REWD, Sveriges främsta beatboxer. Komplett pressmaterial för media och eventarrangörer.',
    'presskit.heading': 'Presskit',
    'presskit.description': 'Professionella medieresurser för journalister, eventarrangörer och branschfolk.',
    'presskit.quickFacts': 'Snabba Fakta',
    'presskit.facts.viceChampion': 'Vice Mästare',
    'presskit.facts.performances': 'Föreställningar',
    'presskit.facts.yearsProfessional': 'År Professionell',
    'presskit.facts.style': 'Stil',
    'presskit.facts.styleValue': 'Hip-Hop / EDM',
    'presskit.tabs.photos': 'Foton',
    'presskit.tabs.biography': 'Biografi',
    'presskit.tabs.achievements': 'Prestationer',
    'presskit.tabs.technical': 'Tekniskt',
    'presskit.photos.title': 'Pressfoton',
    'presskit.photos.description': 'Högupplösta foton tillgängliga för nedladdning. Alla foton är tillgängliga för redaktionell användning.',
    'presskit.photos.creditRequired': 'Fotokreditering Krävs:',
    'presskit.photos.creditDescription': 'När du använder dessa foton, vänligen kreditera fotografen. Fotokrediteringar hjälper till att stödja de professionella fotografer som fångar dessa ögonblick.',
    'presskit.photos.photoBy': 'Foto av:',
    'presskit.photos.download': 'Ladda ner',
    'presskit.photos.photo1.title': 'REWD Professionell Porträtt',
    'presskit.photos.photo1.description': 'Professionell studioporträtt för mediaanvändning',
    'presskit.photos.photo2.title': 'REWD Föreställningsbild',
    'presskit.photos.photo2.description': 'Dynamisk föreställningsfotografering',
    'presskit.photos.photo3.title': 'REWD Actionbild',
    'presskit.photos.photo3.description': 'Beatboxing i aktion - scenföreställning',
    'presskit.photos.photo4.title': 'REWD Live-föreställning',
    'presskit.photos.photo4.description': 'Live-föreställningsfoto',
    'presskit.photos.photo5.title': 'REWD Scennärvaro',
    'presskit.photos.photo5.description': 'Kommenderande scennärvaro under föreställning',
    'presskit.photos.photo6.title': 'REWD Konstnärlig Bild',
    'presskit.photos.photo6.description': 'Konstnärlig fotografering för marknadsföringsändamål',
    'presskit.photos.photo7.title': 'REWD Tävlingsfoto',
    'presskit.photos.photo7.description': 'Tävlingsföreställningsfotografering',
    'presskit.photos.photo8.title': 'REWD Mästerskapsbild',
    'presskit.photos.photo8.description': 'Mästerskapsturnering fotografering',
    'presskit.photos.photo9.title': 'REWD Backstage',
    'presskit.photos.photo9.description': 'Bakom kulisserna-fotografering',
    'presskit.bio.title': 'Biografiversioner',
    'presskit.bio.description': 'Välj mellan biografier av olika längd beroende på dina behov.',
    'presskit.bio.short': 'Kort Bio (50 ord)',
    'presskit.bio.medium': 'Medellång Bio (150 ord)',
    'presskit.bio.long': 'Lång Bio (300+ ord)',
    'presskit.bio.copyText': 'Kopiera Text',
    'presskit.bio.comingSoon': 'Kommer snart',
    'presskit.achievements.title': 'Tävlingsresultat & Utmärkelser',
    'presskit.achievements.comingSoon': 'Kommer snart',
    'presskit.technical.title': 'Tekniska Krav',
    'presskit.technical.description': 'Eventarrangörer kan använda denna information för att säkerställa optimala föreställningsförhållanden.',
    'presskit.technical.categoryTitle': 'Tekniska Krav',
    'presskit.technical.comingSoon': 'Kommer snart',
    'presskit.technical.contactTitle': 'Kontakt för Teknisk Konsultation',
    'presskit.technical.contactDescription': 'För lokaler med specifika tekniska begränsningar eller frågor om utrustning, vänligen kontakta oss minst 48 timmar före evenemanget.',
    'presskit.technical.contactButton': 'Kontakta Tekniskt Team',
    
    // Videos
    'videos.title': 'Uppträdande-videos',
    'videos.subtitle': 'Se REWD i aktion',
    'videos.music': 'MUSIK',
    'videos.videos': 'VIDEOR',
    'videos.count': 'Videor',
    'videos.viceChampion': 'Vice-mästare',
    'videos.shows': 'Shower',
    
    // Competitions
    'competitions.title': 'Tävlingstidslinje - REWDs Prestationer',
    'competitions.subtitle': 'Utforska REWDs tävlingsresa och prestationer inom beatboxing. Från nationella mästerskap till internationella tävlingar.',
    'competitions.champion': 'MÄSTARE',
    'competitions.timeline': 'TIDSLINJE',
    'competitions.yearsPro': 'År Proffs',
    'competitions.viceChampion': 'Vice-Mästare',
    'competitions.competitions': 'Tävlingar',
    'competitions.battleHistory': 'BATTLE-HISTORIK',
    'competitions.archiveComingSoon': 'Tävlingsarkiv Kommer Snart',
    'competitions.archiveDescription': 'REWDs kompletta tävlingstidslinje förbereds. Från lokala battles till internationella mästerskap, bevittna resan för Sveriges främsta beatboxer.',
    'competitions.yearsExperience': 'Års Erfarenhet',
    'competitions.stayTuned': 'Håll utkik efter den kompletta tidslinjen...',
    
    // Footer
    'footer.copyright': '© 2024 REWD - Vincent Söder Willhans. Alla rättigheter förbehållna.',
    'footer.credit': 'Pressfoton kräver attribution vid användning.',
    
    // Common
    'common.loading': 'Laddar...',
    'common.error': 'Ett fel uppstod',
    'common.retry': 'Försök Igen',
    'common.close': 'Stäng',
    'common.next': 'Nästa',
    'common.previous': 'Föregående',
  },
  
  es: {
    // Navigation
    'navigation.about': 'Acerca',
    'navigation.portfolio': 'Portfolio',
    'navigation.performances': 'Actuaciones',
    'navigation.videos': 'Videos',
    'navigation.competitions': 'Competencias',
    'navigation.pressKit': 'Kit de Prensa',
    'navigation.booking': 'Reservas',
    'navigation.reviews': 'Reseñas',
    'navigation.merch': 'Ropa',
    
    // Hero Section
    'hero.name': 'Vincent Söder Willhans',
    'hero.title': 'El mejor beatboxer de Suecia | Subcampeón 2024',
    'hero.cta': 'Descubre su trayectoria',
    
    // About Section
    'about.title': 'Sobre REWD',
    'about.subtitle': 'La Voz Detrás del Ritmo',
    'about.content': 'Vincent Söder Willhans, conocido como REWD, es el principal beatboxer de Suecia y una estrella en ascenso en la escena internacional del beatboxing. Con su estilo único e increíble rango vocal, REWD ha cautivado audiencias por toda Europa y más allá.',
    'about.achievements.title': 'Logros',
    'about.achievements.1': 'Campeón Sueco de Beatbox',
    'about.achievements.2': 'Finalista del Campeonato Europeo',
    'about.achievements.3': 'Ganador de Competencia Internacional',
    
    // Portfolio Section
    'portfolio.title': 'Portfolio',
    'portfolio.subtitle': 'Una colección de sus mejores actuaciones y momentos',
    
    // Reviews Section
    'reviews.title': 'Lo Que Dice la Gente',
    'reviews.subtitle': 'Reseñas de audiencias y organizadores de eventos',
    'reviews.cta': 'Dejar una Reseña',
    'reviews.form.name': 'Tu Nombre',
    'reviews.form.rating': 'Calificación',
    'reviews.form.comment': 'Tu Reseña',
    'reviews.form.submit': 'Enviar Reseña',
    'reviews.form.success': '¡Gracias por tu reseña!',
    
    // Merch/Apparel Section
    'merch.title': 'Merchandising Oficial',
    'merch.subtitle': 'Recibe notificaciones cuando llegue nuevo merch',
    'merch.email.placeholder': 'Ingresa tu email',
    'merch.email.submit': 'Notificarme',
    'merch.email.success': '¡Gracias! Te notificaremos sobre nueva mercancía.',
    'merch.newDrop': '// NUEVO LANZAMIENTO',
    'merch.apparel': 'ROPA',
    'merch.tagline': 'viste el vacío. domina el caos.',
    'merch.comingSoonTagline': 'nada dura para siempre. lanzamientos próximamente.',
    'merch.worldwide': 'mundial',
    'merch.limited': 'limitado',
    'merch.raw': 'crudo',
    'merch.loading': 'cargando...',
    'merch.soon': '[PRONTO]',
    'merch.firstDrop': 'Primer Lanzamiento',
    'merch.firstDropDesc': 'camisetas. sudaderas. lo esencial.',
    'merch.signUpPrompt': 'regístrate o piérdelo.',
    'merch.email': 'email',
    'merch.notify': 'notificar',
    'merch.viewAll': 'Ver Todo',
    'merch.explore': 'explorar →',
    'merch.seoTitle': 'H3X Ropa - viste el vacío | REWD',
    'merch.seoDescription': 'H3X streetwear exclusivo. lanzamientos limitados. envío mundial. nada dura para siempre.',
    'merch.noProducts': 'No se encontraron productos',
    'merch.newsletter': 'Boletín',
    'merch.newsletterDesc': 'acceso prioritario. lanzamientos exclusivos. sin spam.',
    'merch.joinList': 'únete a la lista',
    'merch.backToProducts': '← Volver a productos',
    'merch.addToCart': 'Añadir al Carrito',
    'merch.outOfStock': 'Agotado',
    'merch.selectSize': 'Seleccionar talla',
    'merch.productNotFound': 'Producto no encontrado',
    
    // Contact Section
    'contact.title': 'Ponte en',
    'contact.titleHighlight': 'Contacto',
    'contact.workTogether': 'Trabajemos Juntos',
    'contact.email': 'Email',
    'contact.availableFor': 'Disponible Para:',
    'contact.livePerformances': 'Actuaciones en Vivo',
    'contact.corporateEvents': 'Eventos Corporativos',
    'contact.musicCollaborations': 'Colaboraciones Musicales',
    'contact.competitionJudging': 'Jurado de Competencias',
    'contact.workshopSessions': 'Sesiones de Taller',
    
    // Footer
    'footer.tagline': 'Vincent Söder Willhans | El Mejor Beatboxer de Suecia',
    'footer.getInTouch': 'Contáctanos',
    'footer.allRightsReserved': 'Todos los derechos reservados.',
    
    // Booking Section
    'booking.title': 'Reservar REWD',
    'booking.subtitle': 'Trae beatboxing de clase mundial a tu evento',
    'booking.form.name': 'Nombre Completo',
    'booking.form.email': 'Dirección de Email',
    'booking.form.phone': 'Número de Teléfono',
    'booking.form.eventType': 'Tipo de Evento',
    'booking.form.eventDate': 'Fecha del Evento',
    'booking.form.location': 'Ubicación del Evento',
    'booking.form.duration': 'Duración de la Actuación',
    'booking.form.customDuration': 'Duración personalizada (minutos)',
    'booking.form.customDurationPlaceholder': 'Ingrese la duración en minutos',
    'booking.form.budget': 'Presupuesto (SEK)',
    'booking.form.description': 'Descripción del Evento',
    'booking.form.submit': 'Enviar Solicitud de Reserva',
    'booking.form.success': '¡Solicitud de reserva enviada! Te contactaremos pronto.',
    
    // Event Types
    'event.private': 'Evento Privado',
    'event.corporate': 'Evento Corporativo',
    'event.festival': 'Festival/Concierto',
    'event.competition': 'Competencia/Battle',
    'event.workshop': 'Taller/Masterclass',
    
    // Press Kit
    'presskit.title': 'Kit de Prensa',
    'presskit.subtitle': 'Recursos mediáticos e información',
    'presskit.bio.title': 'Biografía',
    'presskit.photos.title': 'Fotos de Prensa',
    'presskit.contact.title': 'Contacto de Medios',
    
    // Videos
    'videos.title': 'Videos de Actuaciones',
    'videos.subtitle': 'Mira a REWD en acción',
    'videos.music': 'MÚSICA',
    'videos.videos': 'VIDEOS',
    'videos.count': 'Videos',
    'videos.viceChampion': 'Subcampeón',
    'videos.shows': 'Espectáculos',
    
    // Footer
    'footer.copyright': '© 2024 REWD - Vincent Söder Willhans. Todos los derechos reservados.',
    'footer.credit': 'Las fotos de prensa requieren atribución al ser utilizadas.',
    
    // Common
    'common.loading': 'Cargando...',
    'common.error': 'Ocurrió un error',
    'common.retry': 'Intentar de Nuevo',
    'common.close': 'Cerrar',
    'common.next': 'Siguiente',
    'common.previous': 'Anterior',
  },
  
  fr: {
    // Navigation
    'navigation.about': 'À propos',
    'navigation.portfolio': 'Portfolio',
    'navigation.performances': 'Spectacles',
    'navigation.videos': 'Vidéos',
    'navigation.competitions': 'Compétitions',
    'navigation.pressKit': 'Dossier de Presse',
    'navigation.booking': 'Réservation',
    'navigation.reviews': 'Avis',
    'navigation.merch': 'Vêtements',
    
    // Hero Section
    'hero.name': 'Vincent Söder Willhans',
    'hero.title': 'Le meilleur beatboxer de Suède | Vice-champion 2024',
    'hero.cta': 'Découvrez son parcours',
    
    // About Section
    'about.title': 'À Propos de REWD',
    'about.subtitle': 'La Voix Derrière le Beat',
    'about.content': 'Vincent Söder Willhans, connu sous le nom de REWD, est le premier beatboxer de Suède et une étoile montante de la scène internationale du beatboxing. Avec son style unique et son incroyable gamme vocale, REWD a captivé les audiences à travers l\'Europe et au-delà.',
    'about.achievements.title': 'Réalisations',
    'about.achievements.1': 'Champion Suédois de Beatbox',
    'about.achievements.2': 'Finaliste du Championnat Européen',
    'about.achievements.3': 'Gagnant de Compétition Internationale',
    
    // Portfolio Section
    'portfolio.title': 'Portfolio',
    'portfolio.subtitle': 'Une collection de ses meilleures performances et moments',
    
    // Reviews Section
    'reviews.title': 'Ce Que Disent les Gens',
    'reviews.subtitle': 'Avis des audiences et organisateurs d\'événements',
    'reviews.cta': 'Laisser un Avis',
    'reviews.form.name': 'Votre Nom',
    'reviews.form.rating': 'Note',
    'reviews.form.comment': 'Votre Avis',
    'reviews.form.submit': 'Soumettre l\'Avis',
    'reviews.form.success': 'Merci pour votre avis!',
    
    // Merch/Apparel Section
    'merch.title': 'Marchandise Officielle',
    'merch.subtitle': 'Soyez notifié quand nouveau merch arrive',
    'merch.email.placeholder': 'Entrez votre email',
    'merch.email.submit': 'Me Notifier',
    'merch.email.success': 'Merci! Nous vous notifierons de la nouvelle marchandise.',
    'merch.newDrop': '// NOUVEAU DROP',
    'merch.apparel': 'VÊTEMENTS',
    'merch.tagline': 'portez le vide. possédez le chaos.',
    'merch.comingSoonTagline': 'rien ne dure éternellement. drops à venir.',
    'merch.worldwide': 'mondial',
    'merch.limited': 'limité',
    'merch.raw': 'brut',
    'merch.loading': 'chargement...',
    'merch.soon': '[BIENTÔT]',
    'merch.firstDrop': 'Premier Drop',
    'merch.firstDropDesc': 't-shirts. sweats. l\'essentiel.',
    'merch.signUpPrompt': 'inscrivez-vous ou manquez.',
    'merch.email': 'email',
    'merch.notify': 'notifier',
    'merch.viewAll': 'Voir Tout',
    'merch.explore': 'explorer →',
    'merch.seoTitle': 'H3X Vêtements - portez le vide | REWD',
    'merch.seoDescription': 'H3X streetwear exclusif. drops limités. livraison mondiale. rien ne dure éternellement.',
    'merch.noProducts': 'Aucun produit trouvé',
    'merch.newsletter': 'Newsletter',
    'merch.newsletterDesc': 'accès prioritaire. drops exclusifs. pas de spam.',
    'merch.joinList': 'rejoindre la liste',
    'merch.backToProducts': '← Retour aux produits',
    'merch.addToCart': 'Ajouter au Panier',
    'merch.outOfStock': 'Rupture de Stock',
    'merch.selectSize': 'Sélectionner la taille',
    'merch.productNotFound': 'Produit non trouvé',
    
    // Contact Section
    'contact.title': 'Entrer en',
    'contact.titleHighlight': 'Contact',
    'contact.workTogether': 'Travaillons Ensemble',
    'contact.email': 'Email',
    'contact.availableFor': 'Disponible Pour:',
    'contact.livePerformances': 'Performances Live',
    'contact.corporateEvents': 'Événements Corporate',
    'contact.musicCollaborations': 'Collaborations Musicales',
    'contact.competitionJudging': 'Jury de Compétition',
    'contact.workshopSessions': 'Sessions d\'Atelier',
    
    // Footer
    'footer.tagline': 'Vincent Söder Willhans | Meilleur Beatboxer de Suède',
    'footer.getInTouch': 'Nous Contacter',
    'footer.allRightsReserved': 'Tous droits réservés.',
    
    // Booking Section
    'booking.title': 'Réserver REWD',
    'booking.subtitle': 'Amenez du beatboxing de classe mondiale à votre événement',
    'booking.form.name': 'Nom Complet',
    'booking.form.email': 'Adresse Email',
    'booking.form.phone': 'Numéro de Téléphone',
    'booking.form.eventType': 'Type d\'Événement',
    'booking.form.eventDate': 'Date de l\'Événement',
    'booking.form.location': 'Lieu de l\'Événement',
    'booking.form.duration': 'Durée de Performance',
    'booking.form.customDuration': 'Durée personnalisée (minutes)',
    'booking.form.customDurationPlaceholder': 'Entrez la durée en minutes',
    'booking.form.budget': 'Budget (SEK)',
    'booking.form.description': 'Description de l\'Événement',
    'booking.form.submit': 'Envoyer Demande de Réservation',
    'booking.form.success': 'Demande de réservation envoyée! Nous vous recontacterons bientôt.',
    
    // Event Types
    'event.private': 'Événement Privé',
    'event.corporate': 'Événement Corporate',
    'event.festival': 'Festival/Concert',
    'event.competition': 'Compétition/Battle',
    'event.workshop': 'Atelier/Masterclass',
    
    // Press Kit
    'presskit.title': 'Dossier de Presse',
    'presskit.subtitle': 'Ressources médiatiques et informations',
    'presskit.bio.title': 'Biographie',
    'presskit.photos.title': 'Photos de Presse',
    'presskit.contact.title': 'Contact Média',
    
    // Videos
    'videos.title': 'Vidéos de Performance',
    'videos.subtitle': 'Regardez REWD en action',
    'videos.music': 'MUSIQUE',
    'videos.videos': 'VIDÉOS',
    'videos.count': 'Vidéos',
    'videos.viceChampion': 'Vice-champion',
    'videos.shows': 'Spectacles',
    
    // Footer
    'footer.copyright': '© 2024 REWD - Vincent Söder Willhans. Tous droits réservés.',
    'footer.credit': 'Les photos de presse nécessitent une attribution lors de l\'utilisation.',
    
    // Common
    'common.loading': 'Chargement...',
    'common.error': 'Une erreur s\'est produite',
    'common.retry': 'Réessayer',
    'common.close': 'Fermer',
    'common.next': 'Suivant',
    'common.previous': 'Précédent',
  },
  
  de: {
    // Navigation
    'navigation.about': 'Über',
    'navigation.portfolio': 'Portfolio',
    'navigation.performances': 'Auftritte',
    'navigation.videos': 'Videos',
    'navigation.competitions': 'Wettbewerbe',
    'navigation.pressKit': 'Pressekit',
    'navigation.booking': 'Buchung',
    'navigation.reviews': 'Bewertungen',
    'navigation.merch': 'Bekleidung',
    
    // Hero Section
    'hero.name': 'Vincent Söder Willhans',
    'hero.title': 'Schwedens bester Beatboxer | Vize-Champion 2024',
    'hero.cta': 'Entdecke seine Reise',
    
    // About Section
    'about.title': 'Über REWD',
    'about.subtitle': 'Die Stimme Hinter dem Beat',
    'about.content': 'Vincent Söder Willhans, bekannt als REWD, ist Schwedens führender Beatboxer und ein aufsteigender Stern in der internationalen Beatboxing-Szene. Mit seinem einzigartigen Stil und unglaublichen Stimmumfang hat REWD Publikum in ganz Europa und darüber hinaus fasziniert.',
    'about.achievements.title': 'Erfolge',
    'about.achievements.1': 'Schwedischer Beatbox-Champion',
    'about.achievements.2': 'Europameisterschafts-Finalist',
    'about.achievements.3': 'Internationaler Wettbewerbs-Gewinner',
    
    // Portfolio Section
    'portfolio.title': 'Portfolio',
    'portfolio.subtitle': 'Eine Sammlung seiner besten Auftritte und Momente',
    
    // Reviews Section
    'reviews.title': 'Was Leute Sagen',
    'reviews.subtitle': 'Bewertungen von Publikum und Veranstaltern',
    'reviews.cta': 'Bewertung Hinterlassen',
    'reviews.form.name': 'Ihr Name',
    'reviews.form.rating': 'Bewertung',
    'reviews.form.comment': 'Ihre Bewertung',
    'reviews.form.submit': 'Bewertung Absenden',
    'reviews.form.success': 'Vielen Dank für Ihre Bewertung!',
    
    // Merch/Apparel Section
    'merch.title': 'Offizieller Merchandise',
    'merch.subtitle': 'Benachrichtigung erhalten wenn neue Merch verfügbar ist',
    'merch.email.placeholder': 'E-Mail eingeben',
    'merch.email.submit': 'Benachrichtigen',
    'merch.email.success': 'Danke! Wir benachrichtigen Sie über neue Merchandise.',
    'merch.newDrop': '// NEUER DROP',
    'merch.apparel': 'BEKLEIDUNG',
    'merch.tagline': 'trage die Leere. besitze das Chaos.',
    'merch.comingSoonTagline': 'nichts hält ewig. Drops kommen.',
    'merch.worldwide': 'weltweit',
    'merch.limited': 'limitiert',
    'merch.raw': 'roh',
    'merch.loading': 'lädt...',
    'merch.soon': '[BALD]',
    'merch.firstDrop': 'Erster Drop',
    'merch.firstDropDesc': 'T-Shirts. Hoodies. Das Wesentliche.',
    'merch.signUpPrompt': 'anmelden oder verpassen.',
    'merch.email': 'E-Mail',
    'merch.notify': 'benachrichtigen',
    'merch.viewAll': 'Alle Anzeigen',
    'merch.explore': 'erkunden →',
    'merch.seoTitle': 'H3X Bekleidung - trage die Leere | REWD',
    'merch.seoDescription': 'H3X exklusive Streetwear. limitierte Drops. weltweiter Versand. nichts hält ewig.',
    'merch.noProducts': 'Keine Produkte gefunden',
    'merch.newsletter': 'Newsletter',
    'merch.newsletterDesc': 'erster Zugang. exklusive Drops. kein Spam.',
    'merch.joinList': 'der Liste beitreten',
    'merch.backToProducts': '← Zurück zu Produkten',
    'merch.addToCart': 'In den Warenkorb',
    'merch.outOfStock': 'Nicht auf Lager',
    'merch.selectSize': 'Größe wählen',
    'merch.productNotFound': 'Produkt nicht gefunden',
    
    // Contact Section
    'contact.title': 'Kontakt',
    'contact.titleHighlight': 'Aufnehmen',
    'contact.workTogether': 'Lass uns Zusammenarbeiten',
    'contact.email': 'E-Mail',
    'contact.availableFor': 'Verfügbar Für:',
    'contact.livePerformances': 'Live-Auftritte',
    'contact.corporateEvents': 'Firmenveranstaltungen',
    'contact.musicCollaborations': 'Musik-Kollaborationen',
    'contact.competitionJudging': 'Wettbewerbs-Jury',
    'contact.workshopSessions': 'Workshop-Sessions',
    
    // Footer
    'footer.tagline': 'Vincent Söder Willhans | Schwedens Bester Beatboxer',
    'footer.getInTouch': 'Kontaktieren Sie uns',
    'footer.allRightsReserved': 'Alle Rechte vorbehalten.',
    
    // Booking Section
    'booking.title': 'REWD Buchen',
    'booking.subtitle': 'Bringen Sie Weltklasse-Beatboxing zu Ihrer Veranstaltung',
    'booking.form.name': 'Vollständiger Name',
    'booking.form.email': 'E-Mail-Adresse',
    'booking.form.phone': 'Telefonnummer',
    'booking.form.eventType': 'Veranstaltungstyp',
    'booking.form.eventDate': 'Veranstaltungsdatum',
    'booking.form.location': 'Veranstaltungsort',
    'booking.form.duration': 'Auftritts-Dauer',
    'booking.form.customDuration': 'Benutzerdefinierte Dauer (Minuten)',
    'booking.form.customDurationPlaceholder': 'Geben Sie die Dauer in Minuten ein',
    'booking.form.budget': 'Budget (SEK)',
    'booking.form.description': 'Veranstaltungsbeschreibung',
    'booking.form.submit': 'Buchungsanfrage Senden',
    'booking.form.success': 'Buchungsanfrage gesendet! Wir melden uns bald.',
    
    // Event Types
    'event.private': 'Private Veranstaltung',
    'event.corporate': 'Firmenveranstaltung',
    'event.festival': 'Festival/Konzert',
    'event.competition': 'Wettbewerb/Battle',
    'event.workshop': 'Workshop/Masterclass',
    
    // Press Kit
    'presskit.title': 'Pressekit',
    'presskit.subtitle': 'Medienressourcen und Informationen',
    'presskit.bio.title': 'Biografie',
    'presskit.photos.title': 'Pressefotos',
    'presskit.contact.title': 'Medienkontakt',
    
    // Videos
    'videos.title': 'Auftritts-Videos',
    'videos.subtitle': 'Sehen Sie REWD in Aktion',
    'videos.music': 'MUSIK',
    'videos.videos': 'VIDEOS',
    'videos.count': 'Videos',
    'videos.viceChampion': 'Vize-Meister',
    'videos.shows': 'Shows',
    
    // Footer
    'footer.copyright': '© 2024 REWD - Vincent Söder Willhans. Alle Rechte vorbehalten.',
    'footer.credit': 'Pressefotos erfordern Namensnennung bei Verwendung.',
    
    // Common
    'common.loading': 'Lädt...',
    'common.error': 'Ein Fehler ist aufgetreten',
    'common.retry': 'Erneut Versuchen',
    'common.close': 'Schließen',
    'common.next': 'Weiter',
    'common.previous': 'Zurück',
  },
  
  pt: {
    // Navigation
    'navigation.about': 'Sobre',
    'navigation.portfolio': 'Portfolio',
    'navigation.performances': 'Apresentações',
    'navigation.videos': 'Vídeos',
    'navigation.competitions': 'Competições',
    'navigation.pressKit': 'Kit de Imprensa',
    'navigation.booking': 'Reservas',
    'navigation.reviews': 'Avaliações',
    'navigation.merch': 'Vestuário',
    
    // Hero Section
    'hero.name': 'Vincent Söder Willhans',
    'hero.title': 'O melhor beatboxer da Suécia | Vice-campeão 2024',
    'hero.cta': 'Descubra sua jornada',
    
    // About Section
    'about.title': 'Sobre REWD',
    'about.subtitle': 'A Voz Por Trás da Batida',
    'about.content': 'Vincent Söder Willhans, conhecido como REWD, é o principal beatboxer da Suécia e uma estrela em ascensão na cena internacional do beatboxing. Com seu estilo único e incrível alcance vocal, REWD cativou audiências por toda a Europa e além.',
    'about.achievements.title': 'Conquistas',
    'about.achievements.1': 'Campeão Sueco de Beatbox',
    'about.achievements.2': 'Finalista do Campeonato Europeu',
    'about.achievements.3': 'Vencedor de Competição Internacional',
    
    // Portfolio Section
    'portfolio.title': 'Portfolio',
    'portfolio.subtitle': 'Uma coleção de suas melhores performances e momentos',
    
    // Reviews Section
    'reviews.title': 'O Que as Pessoas Dizem',
    'reviews.subtitle': 'Avaliações de audiências e organizadores de eventos',
    'reviews.cta': 'Deixar uma Avaliação',
    'reviews.form.name': 'Seu Nome',
    'reviews.form.rating': 'Avaliação',
    'reviews.form.comment': 'Sua Avaliação',
    'reviews.form.submit': 'Enviar Avaliação',
    'reviews.form.success': 'Obrigado pela sua avaliação!',
    
    // Merch/Apparel Section
    'merch.title': 'Merchandise Oficial',
    'merch.subtitle': 'Seja notificado quando novos produtos chegarem',
    'merch.email.placeholder': 'Digite seu email',
    'merch.email.submit': 'Me Notificar',
    'merch.email.success': 'Obrigado! Notificaremos você sobre nova mercadoria.',
    'merch.newDrop': '// NOVO LANÇAMENTO',
    'merch.apparel': 'VESTUÁRIO',
    'merch.tagline': 'vista o vazio. domine o caos.',
    'merch.comingSoonTagline': 'nada dura para sempre. lançamentos em breve.',
    'merch.worldwide': 'mundial',
    'merch.limited': 'limitado',
    'merch.raw': 'cru',
    'merch.loading': 'carregando...',
    'merch.soon': '[EM BREVE]',
    'merch.firstDrop': 'Primeiro Lançamento',
    'merch.firstDropDesc': 'camisetas. moletons. o essencial.',
    'merch.signUpPrompt': 'inscreva-se ou perca.',
    'merch.email': 'email',
    'merch.notify': 'notificar',
    'merch.viewAll': 'Ver Tudo',
    'merch.explore': 'explorar →',
    'merch.seoTitle': 'H3X Vestuário - vista o vazio | REWD',
    'merch.seoDescription': 'H3X streetwear exclusivo. lançamentos limitados. envio mundial. nada dura para sempre.',
    'merch.noProducts': 'Nenhum produto encontrado',
    'merch.newsletter': 'Newsletter',
    'merch.newsletterDesc': 'acesso prioritário. lançamentos exclusivos. sem spam.',
    'merch.joinList': 'entrar na lista',
    'merch.backToProducts': '← Voltar aos produtos',
    'merch.addToCart': 'Adicionar ao Carrinho',
    'merch.outOfStock': 'Esgotado',
    'merch.selectSize': 'Selecionar tamanho',
    'merch.productNotFound': 'Produto não encontrado',
    
    // Contact Section
    'contact.title': 'Entre em',
    'contact.titleHighlight': 'Contato',
    'contact.workTogether': 'Vamos Trabalhar Juntos',
    'contact.email': 'Email',
    'contact.availableFor': 'Disponível Para:',
    'contact.livePerformances': 'Performances ao Vivo',
    'contact.corporateEvents': 'Eventos Corporativos',
    'contact.musicCollaborations': 'Colaborações Musicais',
    'contact.competitionJudging': 'Júri de Competição',
    'contact.workshopSessions': 'Sessões de Workshop',
    
    // Footer
    'footer.tagline': 'Vincent Söder Willhans | O Melhor Beatboxer da Suécia',
    'footer.getInTouch': 'Entre em contato',
    'footer.allRightsReserved': 'Todos os direitos reservados.',
    
    // Booking Section
    'booking.title': 'Reservar REWD',
    'booking.subtitle': 'Traga beatboxing de classe mundial para seu evento',
    'booking.form.name': 'Nome Completo',
    'booking.form.email': 'Endereço de Email',
    'booking.form.phone': 'Número de Telefone',
    'booking.form.eventType': 'Tipo de Evento',
    'booking.form.eventDate': 'Data do Evento',
    'booking.form.location': 'Local do Evento',
    'booking.form.duration': 'Duração da Performance',
    'booking.form.customDuration': 'Duração personalizada (minutos)',
    'booking.form.customDurationPlaceholder': 'Digite a duração em minutos',
    'booking.form.budget': 'Orçamento (SEK)',
    'booking.form.description': 'Descrição do Evento',
    'booking.form.submit': 'Enviar Solicitação de Reserva',
    'booking.form.success': 'Solicitação de reserva enviada! Entraremos em contato em breve.',
    
    // Event Types
    'event.private': 'Evento Privado',
    'event.corporate': 'Evento Corporativo',
    'event.festival': 'Festival/Concerto',
    'event.competition': 'Competição/Battle',
    'event.workshop': 'Workshop/Masterclass',
    
    // Press Kit
    'presskit.title': 'Kit de Imprensa',
    'presskit.subtitle': 'Recursos de mídia e informações',
    'presskit.bio.title': 'Biografia',
    'presskit.photos.title': 'Fotos de Imprensa',
    'presskit.contact.title': 'Contato de Mídia',
    
    // Videos
    'videos.title': 'Vídeos de Performance',
    'videos.subtitle': 'Veja REWD em ação',
    'videos.music': 'MÚSICA',
    'videos.videos': 'VÍDEOS',
    'videos.count': 'Vídeos',
    'videos.viceChampion': 'Vice-campeão',
    'videos.shows': 'Shows',
    
    // Footer
    'footer.copyright': '© 2024 REWD - Vincent Söder Willhans. Todos os direitos reservados.',
    'footer.credit': 'Fotos de imprensa requerem atribuição quando utilizadas.',
    
    // Common
    'common.loading': 'Carregando...',
    'common.error': 'Ocorreu um erro',
    'common.retry': 'Tentar Novamente',
    'common.close': 'Fechar',
    'common.next': 'Próximo',
    'common.previous': 'Anterior',
  },
  
  ja: {
    // Navigation
    'navigation.about': 'アバウト',
    'navigation.portfolio': 'ポートフォリオ',
    'navigation.performances': 'パフォーマンス',
    'navigation.videos': '動画',
    'navigation.competitions': 'コンペティション',
    'navigation.pressKit': 'プレスキット',
    'navigation.booking': '予約',
    'navigation.reviews': 'レビュー',
    'navigation.merch': 'アパレル',
    
    // Hero Section
    'hero.name': 'Vincent Söder Willhans',
    'hero.title': 'スウェーデントップビートボクサー | 準優勝2024',
    'hero.cta': '彼の旅を発見しよう',
    
    // About Section
    'about.title': 'REWDについて',
    'about.subtitle': 'ビートの背後にある声',
    'about.content': 'REWDとして知られるVincent Söder Willhansは、スウェーデンの主要なビートボクサーであり、国際的なビートボクシングシーンで注目されるライジングスターです。彼のユニークなスタイルと驚異的な音域で、REWDはヨーロッパ全土そしてその先の観客を魅了しています。',
    'about.achievements.title': '実績',
    'about.achievements.1': 'スウェーデンビートボクシングチャンピオン',
    'about.achievements.2': 'ヨーロッパ選手権ファイナリスト',
    'about.achievements.3': '国際大会優勝者',
    
    // Portfolio Section
    'portfolio.title': 'ポートフォリオ',
    'portfolio.subtitle': '彼の最高のパフォーマンスと瞬間のコレクション',
    
    // Reviews Section
    'reviews.title': '人々の声',
    'reviews.subtitle': '観客とイベント主催者からのレビュー',
    'reviews.cta': 'レビューを残す',
    'reviews.form.name': 'お名前',
    'reviews.form.rating': '評価',
    'reviews.form.comment': 'あなたのレビュー',
    'reviews.form.submit': 'レビューを送信',
    'reviews.form.success': 'レビューありがとうございます！',
    
    // Merch/Apparel Section
    'merch.title': '公式グッズ',
    'merch.subtitle': '新しいグッズの発売を通知する',
    'merch.email.placeholder': 'メールアドレスを入力',
    'merch.email.submit': '通知を受け取る',
    'merch.email.success': 'ありがとうございます！新しいグッズについてお知らせします。',
    'merch.newDrop': '// 新着',
    'merch.apparel': 'アパレル',
    'merch.tagline': '虚無を纏え。混沌を支配せよ。',
    'merch.comingSoonTagline': '永遠に続くものはない。リリース予定。',
    'merch.worldwide': '世界中',
    'merch.limited': '限定',
    'merch.raw': '生',
    'merch.loading': '読み込み中...',
    'merch.soon': '[近日公開]',
    'merch.firstDrop': 'ファーストドロップ',
    'merch.firstDropDesc': 'Tシャツ。パーカー。必需品。',
    'merch.signUpPrompt': '登録するか、見逃すか。',
    'merch.email': 'メール',
    'merch.notify': '通知',
    'merch.viewAll': 'すべて表示',
    'merch.explore': '探索 →',
    'merch.seoTitle': 'H3X アパレル - 虚無を纏え | REWD',
    'merch.seoDescription': 'H3X限定ストリートウェア。限定リリース。世界中に発送。永遠に続くものはない。',
    'merch.noProducts': '商品が見つかりません',
    'merch.newsletter': 'ニュースレター',
    'merch.newsletterDesc': '優先アクセス。限定リリース。スパムなし。',
    'merch.joinList': 'リストに参加',
    'merch.backToProducts': '← 商品に戻る',
    'merch.addToCart': 'カートに追加',
    'merch.outOfStock': '在庫切れ',
    'merch.selectSize': 'サイズを選択',
    'merch.productNotFound': '商品が見つかりません',
    
    // Contact Section
    'contact.title': 'お問い',
    'contact.titleHighlight': '合わせ',
    'contact.workTogether': '一緒に働きましょう',
    'contact.email': 'メール',
    'contact.availableFor': '対応可能:',
    'contact.livePerformances': 'ライブパフォーマンス',
    'contact.corporateEvents': '企業イベント',
    'contact.musicCollaborations': '音楽コラボレーション',
    'contact.competitionJudging': 'コンペティション審査',
    'contact.workshopSessions': 'ワークショップセッション',
    
    // Footer
    'footer.tagline': 'Vincent Söder Willhans | スウェーデントップビートボクサー',
    'footer.getInTouch': 'お問い合わせ',
    'footer.allRightsReserved': '全著作権所有。',
    
    // Booking Section
    'booking.title': 'REWDを予約',
    'booking.subtitle': 'あなたのイベントに世界クラスのビートボクシングを',
    'booking.form.name': 'フルネーム',
    'booking.form.email': 'メールアドレス',
    'booking.form.phone': '電話番号',
    'booking.form.eventType': 'イベントタイプ',
    'booking.form.eventDate': 'イベント日',
    'booking.form.location': 'イベント場所',
    'booking.form.duration': 'パフォーマンス時間',
    'booking.form.customDuration': 'カスタム時間（分）',
    'booking.form.customDurationPlaceholder': '分単位で入力してください',
    'booking.form.budget': '予算（SEK）',
    'booking.form.description': 'イベント説明',
    'booking.form.submit': '予約リクエストを送信',
    'booking.form.success': '予約リクエストを送信しました！すぐにご連絡いたします。',
    
    // Event Types
    'event.private': 'プライベートイベント',
    'event.corporate': '企業イベント',
    'event.festival': 'フェスティバル/コンサート',
    'event.competition': 'コンペティション/バトル',
    'event.workshop': 'ワークショップ/マスタークラス',
    
    // Press Kit
    'presskit.title': 'プレスキット',
    'presskit.subtitle': 'メディアリソースと情報',
    'presskit.bio.title': '経歴',
    'presskit.photos.title': 'プレス写真',
    'presskit.contact.title': 'メディア連絡先',
    
    // Videos
    'videos.title': 'パフォーマンス動画',
    'videos.subtitle': 'REWDの活動を見る',
    'videos.music': '音楽',
    'videos.videos': '動画',
    'videos.count': '動画',
    'videos.viceChampion': '準優勝',
    'videos.shows': 'ショー',
    
    // Footer
    'footer.copyright': '© 2024 REWD - Vincent Söder Willhans. 全著作権所有。',
    'footer.credit': 'プレス写真の使用時には帰属表示が必要です。',
    
    // Common
    'common.loading': '読み込み中...',
    'common.error': 'エラーが発生しました',
    'common.retry': '再試行',
    'common.close': '閉じる',
    'common.next': '次へ',
    'common.previous': '前へ',
  },
  
  ru: {
    // Navigation
    'navigation.about': 'О нас',
    'navigation.portfolio': 'Портфолио',
    'navigation.performances': 'Выступления',
    'navigation.videos': 'Видео',
    'navigation.competitions': 'Конкурсы',
    'navigation.pressKit': 'Пресс-кит',
    'navigation.booking': 'Бронирование',
    'navigation.reviews': 'Отзывы',
    'navigation.merch': 'Одежда',
    
    // Hero Section
    'hero.name': 'Vincent Söder Willhans',
    'hero.title': 'Лучший битбоксер Швеции | Вице-чемпион 2024',
    'hero.cta': 'Откройте его путь',
    
    // About Section
    'about.title': 'О REWD',
    'about.subtitle': 'Голос За Битом',
    'about.content': 'Винсент Седер Виллханс, известный как REWD, является ведущим битбоксером Швеции и восходящей звездой международной битбоксинг-сцены. Со своим уникальным стилем и невероятным диапазоном голоса, REWD завораживает аудиторию по всей Европе и за её пределами.',
    'about.achievements.title': 'Достижения',
    'about.achievements.1': 'Чемпион Швеции по Битбоксингу',
    'about.achievements.2': 'Финалист Чемпионата Европы',
    'about.achievements.3': 'Победитель Международного Конкурса',
    
    // Portfolio Section
    'portfolio.title': 'Портфолио',
    'portfolio.subtitle': 'Коллекция его лучших выступлений и моментов',
    
    // Reviews Section
    'reviews.title': 'Что Говорят Люди',
    'reviews.subtitle': 'Отзывы от аудитории и организаторов мероприятий',
    'reviews.cta': 'Оставить Отзыв',
    'reviews.form.name': 'Ваше Имя',
    'reviews.form.rating': 'Оценка',
    'reviews.form.comment': 'Ваш Отзыв',
    'reviews.form.submit': 'Отправить Отзыв',
    'reviews.form.success': 'Спасибо за ваш отзыв!',
    
    // Merch/Apparel Section
    'merch.title': 'Официальный Мерчандайз',
    'merch.subtitle': 'Получайте уведомления о новом мерче',
    'merch.email.placeholder': 'Введите ваш email',
    'merch.email.submit': 'Уведомить Меня',
    'merch.email.success': 'Спасибо! Мы уведомим вас о новом мерчандайзе.',
    'merch.newDrop': '// НОВЫЙ ДРОП',
    'merch.apparel': 'ОДЕЖДА',
    'merch.tagline': 'носи пустоту. владей хаосом.',
    'merch.comingSoonTagline': 'ничто не вечно. дропы скоро.',
    'merch.worldwide': 'по всему миру',
    'merch.limited': 'лимитировано',
    'merch.raw': 'сырой',
    'merch.loading': 'загрузка...',
    'merch.soon': '[СКОРО]',
    'merch.firstDrop': 'Первый Дроп',
    'merch.firstDropDesc': 'футболки. худи. основы.',
    'merch.signUpPrompt': 'подпишись или упусти.',
    'merch.email': 'email',
    'merch.notify': 'уведомить',
    'merch.viewAll': 'Смотреть Все',
    'merch.explore': 'исследовать →',
    'merch.seoTitle': 'H3X Одежда - носи пустоту | REWD',
    'merch.seoDescription': 'H3X эксклюзивная уличная одежда. лимитированные дропы. доставка по всему миру. ничто не вечно.',
    'merch.noProducts': 'Товары не найдены',
    'merch.newsletter': 'Рассылка',
    'merch.newsletterDesc': 'первый доступ. эксклюзивные дропы. без спама.',
    'merch.joinList': 'присоединиться к списку',
    'merch.backToProducts': '← Назад к товарам',
    'merch.addToCart': 'В Корзину',
    'merch.outOfStock': 'Нет в Наличии',
    'merch.selectSize': 'Выберите размер',
    'merch.productNotFound': 'Товар не найден',
    
    // Contact Section
    'contact.title': 'Связаться',
    'contact.titleHighlight': 'С Нами',
    'contact.workTogether': 'Давайте Работать Вместе',
    'contact.email': 'Email',
    'contact.availableFor': 'Доступен Для:',
    'contact.livePerformances': 'Живые Выступления',
    'contact.corporateEvents': 'Корпоративные Мероприятия',
    'contact.musicCollaborations': 'Музыкальные Коллаборации',
    'contact.competitionJudging': 'Судейство Конкурсов',
    'contact.workshopSessions': 'Сессии Воркшопов',
    
    // Footer
    'footer.tagline': 'Vincent Söder Willhans | Лучший Битбоксер Швеции',
    'footer.getInTouch': 'Связаться с нами',
    'footer.allRightsReserved': 'Все права защищены.',
    
    // Booking Section
    'booking.title': 'Забронировать REWD',
    'booking.subtitle': 'Привезите битбоксинг мирового класса на ваше мероприятие',
    'booking.form.name': 'Полное Имя',
    'booking.form.email': 'Адрес Электронной Почты',
    'booking.form.phone': 'Номер Телефона',
    'booking.form.eventType': 'Тип Мероприятия',
    'booking.form.eventDate': 'Дата Мероприятия',
    'booking.form.location': 'Место Мероприятия',
    'booking.form.duration': 'Продолжительность Выступления',
    'booking.form.customDuration': 'Пользовательская продолжительность (минуты)',
    'booking.form.customDurationPlaceholder': 'Введите продолжительность в минутах',
    'booking.form.budget': 'Бюджет (SEK)',
    'booking.form.description': 'Описание Мероприятия',
    'booking.form.submit': 'Отправить Запрос на Бронирование',
    'booking.form.success': 'Запрос на бронирование отправлен! Мы свяжемся с вами в ближайшее время.',
    
    // Event Types
    'event.private': 'Частное Мероприятие',
    'event.corporate': 'Корпоративное Мероприятие',
    'event.festival': 'Фестиваль/Концерт',
    'event.competition': 'Соревнование/Батл',
    'event.workshop': 'Мастер-класс',
    
    // Press Kit
    'presskit.title': 'Пресс-кит',
    'presskit.subtitle': 'Медиа-ресурсы и информация',
    'presskit.bio.title': 'Биография',
    'presskit.photos.title': 'Пресс-фото',
    'presskit.contact.title': 'Медиа-контакт',
    
    // Videos
    'videos.title': 'Видео Выступлений',
    'videos.subtitle': 'Смотрите REWD в действии',
    'videos.music': 'МУЗЫКА',
    'videos.videos': 'ВИДЕО',
    'videos.count': 'Видео',
    'videos.viceChampion': 'Вице-чемпион',
    'videos.shows': 'Шоу',
    
    // Footer
    'footer.copyright': '© 2024 REWD - Vincent Söder Willhans. Все права защищены.',
    'footer.credit': 'Пресс-фото требуют указания авторства при использовании.',
    
    // Common
    'common.loading': 'Загрузка...',
    'common.error': 'Произошла ошибка',
    'common.retry': 'Попробовать Снова',
    'common.close': 'Закрыть',
    'common.next': 'Далее',
    'common.previous': 'Назад',
  },
  
  zh: {
    // Navigation
    'navigation.about': '关于',
    'navigation.portfolio': '作品集',
    'navigation.performances': '表演',
    'navigation.videos': '视频',
    'navigation.competitions': '竞赛',
    'navigation.pressKit': '媒体资料',
    'navigation.booking': '预订',
    'navigation.reviews': '评价',
    'navigation.merch': '服装',
    
    // Hero Section
    'hero.name': 'Vincent Söder Willhans',
    'hero.title': '瑞典顶级口技表演者 | 2024亚军',
    'hero.cta': '探索他的旅程',
    
    // About Section
    'about.title': '关于REWD',
    'about.subtitle': '节拍背后的声音',
    'about.content': 'Vincent Söder Willhans，艺名REWD，是瑞典顶尖的口技表演者，也是国际口技界的新星。凭借其独特的风格和令人难以置信的音域，REWD征服了整个欧洲乃至全世界的观众。',
    'about.achievements.title': '成就',
    'about.achievements.1': '瑞典口技冠军',
    'about.achievements.2': '欧洲锦标赛决赛选手',
    'about.achievements.3': '国际比赛获胜者',
    
    // Portfolio Section
    'portfolio.title': '作品集',
    'portfolio.subtitle': '他最佳表演和精彩瞬间的集合',
    
    // Reviews Section
    'reviews.title': '大家怎么说',
    'reviews.subtitle': '来自观众和活动组织者的评价',
    'reviews.cta': '留下评价',
    'reviews.form.name': '您的姓名',
    'reviews.form.rating': '评分',
    'reviews.form.comment': '您的评价',
    'reviews.form.submit': '提交评价',
    'reviews.form.success': '感谢您的评价！',
    
    // Merch/Apparel Section
    'merch.title': '官方商品',
    'merch.subtitle': '新商品上架时获得通知',
    'merch.email.placeholder': '输入您的邮箱',
    'merch.email.submit': '通知我',
    'merch.email.success': '谢谢！我们会通知您有关新商品的信息。',
    'merch.newDrop': '// 新品发布',
    'merch.apparel': '服装',
    'merch.tagline': '穿上虚无。掌控混沌。',
    'merch.comingSoonTagline': '没有什么是永恒的。即将发布。',
    'merch.worldwide': '全球',
    'merch.limited': '限量',
    'merch.raw': '原始',
    'merch.loading': '加载中...',
    'merch.soon': '[即将]',
    'merch.firstDrop': '首次发布',
    'merch.firstDropDesc': 'T恤。连帽衫。必需品。',
    'merch.signUpPrompt': '注册或错过。',
    'merch.email': '邮箱',
    'merch.notify': '通知',
    'merch.viewAll': '查看全部',
    'merch.explore': '探索 →',
    'merch.seoTitle': 'H3X 服装 - 穿上虚无 | REWD',
    'merch.seoDescription': 'H3X独家街头服饰。限量发售。全球配送。没有什么是永恒的。',
    'merch.noProducts': '未找到产品',
    'merch.newsletter': '订阅通讯',
    'merch.newsletterDesc': '优先访问。独家发布。无垃圾邮件。',
    'merch.joinList': '加入列表',
    'merch.backToProducts': '← 返回产品',
    'merch.addToCart': '加入购物车',
    'merch.outOfStock': '缺货',
    'merch.selectSize': '选择尺码',
    'merch.productNotFound': '未找到产品',
    
    // Contact Section
    'contact.title': '联系',
    'contact.titleHighlight': '我们',
    'contact.workTogether': '让我们一起合作',
    'contact.email': '邮箱',
    'contact.availableFor': '可提供服务:',
    'contact.livePerformances': '现场表演',
    'contact.corporateEvents': '企业活动',
    'contact.musicCollaborations': '音乐合作',
    'contact.competitionJudging': '比赛评审',
    'contact.workshopSessions': '工作坊课程',
    
    // Footer
    'footer.tagline': 'Vincent Söder Willhans | 瑞典顶级口技表演者',
    'footer.getInTouch': '联系我们',
    'footer.allRightsReserved': '版权所有。',
    
    // Booking Section
    'booking.title': '预订REWD',
    'booking.subtitle': '为您的活动带来世界级口技表演',
    'booking.form.name': '全名',
    'booking.form.email': '邮箱地址',
    'booking.form.phone': '电话号码',
    'booking.form.eventType': '活动类型',
    'booking.form.eventDate': '活动日期',
    'booking.form.location': '活动地点',
    'booking.form.duration': '表演时长',
    'booking.form.customDuration': '自定义时长（分钟）',
    'booking.form.customDurationPlaceholder': '输入时长（分钟）',
    'booking.form.budget': '预算（SEK）',
    'booking.form.description': '活动描述',
    'booking.form.submit': '发送预订请求',
    'booking.form.success': '预订请求已发送！我们会尽快与您联系。',
    
    // Event Types
    'event.private': '私人活动',
    'event.corporate': '企业活动',
    'event.festival': '音乐节/演唱会',
    'event.competition': '比赛/对战',
    'event.workshop': '工作坊/大师班',
    
    // Press Kit
    'presskit.title': '媒体资料',
    'presskit.subtitle': '媒体资源和信息',
    'presskit.bio.title': '传记',
    'presskit.photos.title': '媒体照片',
    'presskit.contact.title': '媒体联系',
    
    // Videos
    'videos.title': '表演视频',
    'videos.subtitle': '观看REWD的精彩表演',
    'videos.music': '音乐',
    'videos.videos': '视频',
    'videos.count': '视频',
    'videos.viceChampion': '亚军',
    'videos.shows': '表演',
    
    // Footer
    'footer.copyright': '© 2024 REWD - Vincent Söder Willhans. 版权所有。',
    'footer.credit': '使用媒体照片时需要注明出处。',
    
    // Common
    'common.loading': '加载中...',
    'common.error': '发生错误',
    'common.retry': '重试',
    'common.close': '关闭',
    'common.next': '下一个',
    'common.previous': '上一个',
  },
  
  pirate: {
    // Navigation
    'navigation.about': 'About Me Crew',
    'navigation.portfolio': 'Me Plunder',
    'navigation.performances': 'Shanties',
    'navigation.videos': 'Movin\' Pictures',
    'navigation.competitions': 'Battles',
    'navigation.pressKit': 'Wanted Posters',
    'navigation.booking': 'Hire Me Ship',
    'navigation.reviews': 'Crew Tales',
    'navigation.merch': 'Booty',
    
    // Hero Section
    'hero.name': 'Cap\'n Vincent Söder Willhans',
    'hero.title': 'Arrr! Sweden\'s Finest Beatboxin\' Buccaneer | Vice-Champion 2024',
    'hero.cta': 'Discover Me Voyage, Yarr!',
    
    // About Section
    'about.title': 'About Cap\'n REWD',
    'about.subtitle': 'The Voice Behind the Sea Shanty',
    'about.content': 'Ahoy! Vincent Söder Willhans, known as REWD across the seven seas, be Sweden\'s most fearsome beatboxer and a risin\' star in the international beatboxin\' waters. With his unique style and incredible vocal range, REWD has captivated crews across Europe and beyond, arrr!',
    'about.achievements.title': 'Me Conquests',
    'about.achievements.1': 'Swedish Beatbox Champion, Yarr!',
    'about.achievements.2': 'European Championship Finalist',
    'about.achievements.3': 'International Plunderer of Trophies',
    
    // Portfolio Section
    'portfolio.title': 'Me Treasure Chest',
    'portfolio.subtitle': 'A collection of me finest shanties and moments on the high seas',
    
    // Reviews Section
    'reviews.title': 'What Me Crew Says',
    'reviews.subtitle': 'Tales from landlubbers and event captains alike',
    'reviews.cta': 'Leave Yer Mark',
    'reviews.form.name': 'Yer Name, Matey',
    'reviews.form.rating': 'How Many Doubloons?',
    'reviews.form.comment': 'Yer Tale',
    'reviews.form.submit': 'Send It Off!',
    'reviews.form.success': 'Arrr, thanks fer yer words!',
    
    // Merch/Apparel Section
    'merch.title': 'Official Pirate Booty',
    'merch.subtitle': 'Get notified when new treasure drops, yarr!',
    'merch.email.placeholder': 'Yer message in a bottle address',
    'merch.email.submit': 'Signal Me Ship!',
    'merch.email.success': 'Arrr! We\'ll send a parrot when new booty arrives.',
    'merch.newDrop': '// NEW PLUNDER',
    'merch.apparel': 'BOOTY',
    'merch.tagline': 'wear the void. sail the chaos.',
    'merch.comingSoonTagline': 'nothin\' lasts forever. treasure drops comin\'.',
    'merch.worldwide': 'across the seas',
    'merch.limited': 'limited loot',
    'merch.raw': 'raw',
    'merch.loading': 'hoistin\' the sails...',
    'merch.soon': '[SOON, YARR]',
    'merch.firstDrop': 'First Plunder',
    'merch.firstDropDesc': 'tees. hoodies. pirate essentials.',
    'merch.signUpPrompt': 'sign up or walk the plank.',
    'merch.email': 'message bottle',
    'merch.notify': 'signal',
    'merch.viewAll': 'View All Booty',
    'merch.explore': 'explore the loot →',
    'merch.seoTitle': 'H3X Booty - wear the void | REWD',
    'merch.seoDescription': 'H3X exclusive pirate gear. limited drops. worldwide shipping across all seven seas.',
    'merch.noProducts': 'No treasure found in these waters',
    'merch.newsletter': 'Parrot Post',
    'merch.newsletterDesc': 'first access. exclusive drops. no scurvy spam.',
    'merch.joinList': 'join me crew',
    'merch.backToProducts': '← Back to the treasure',
    'merch.addToCart': 'Add to Me Chest',
    'merch.outOfStock': 'Plundered Already!',
    'merch.selectSize': 'Pick yer size, matey',
    'merch.productNotFound': 'This treasure be lost to the depths',
    
    // Contact Section
    'contact.title': 'Send a',
    'contact.titleHighlight': 'Parrot',
    'contact.workTogether': 'Let\'s Sail Together, Yarr!',
    'contact.email': 'Message Bottle',
    'contact.availableFor': 'Available Fer:',
    'contact.livePerformances': 'Live Shanties',
    'contact.corporateEvents': 'Merchant Events',
    'contact.musicCollaborations': 'Sea Shanty Collabs',
    'contact.competitionJudging': 'Battle Judgin\'',
    'contact.workshopSessions': 'Teachin\' the Ways',
    
    // Footer
    'footer.tagline': 'Cap\'n Vincent Söder Willhans | Sweden\'s Finest Beatboxin\' Pirate',
    'footer.getInTouch': 'Send a parrot',
    'footer.allRightsReserved': 'All rights reserved by the Pirate Code.',
    
    // Booking Section
    'booking.title': 'Hire Me Ship',
    'booking.subtitle': 'Bring world-class beatboxin\' to yer gathering, arrr!',
    'booking.form.name': 'Yer Full Name, Sailor',
    'booking.form.email': 'Message Bottle Address',
    'booking.form.phone': 'Signal Cannon Number',
    'booking.form.eventType': 'Type of Gathering',
    'booking.form.selectEventType': 'What manner of event be this?',
    'booking.form.selectDuration': 'How long shall I perform?',
    'booking.form.locationPlaceholder': 'Port, tavern, or coordinates',
    'booking.form.optional': 'If ye wish',
    'booking.form.descriptionPlaceholder': 'Tell me more about yer gathering, who be attendin\', and any special requests...',
    'booking.form.submitting': 'Sendin\' the parrot...',
    'booking.form.eventDate': 'Date of the Gathering',
    'booking.form.location': 'Where Be the Event?',
    'booking.form.duration': 'Performance Length',
    'booking.form.customDuration': 'Custom Duration (minutes)',
    'booking.form.customDurationPlaceholder': 'Enter duration in minutes',
    'booking.form.budget': 'Doubloons (SEK)',
    'booking.form.description': 'Tell Me About the Event',
    'booking.form.submit': 'Send Booking Request, Yarr!',
    'booking.form.success': 'Message sent! I\'ll get back to ye soon, matey.',
    'booking.form.success.title': 'Arrr! Request Received!',
    'booking.form.success.description': 'Thanks fer yer interest! I\'ll send a parrot back within 24 hours.',
    'booking.form.error.title': 'Blimey!',
    'booking.form.error.description': 'Failed to send. Try again, ye scallywag!',
    'booking.form.eventTypes.private': 'Private Gathering',
    'booking.form.eventTypes.corporate': 'Merchant Event',
    'booking.form.eventTypes.festival': 'Festival/Battle',
    'booking.form.eventTypes.workshop': 'Teaching Session',
    'booking.form.eventTypes.recording': 'Recording Session',
    'booking.form.eventTypes.other': 'Other Adventures',
    'booking.form.durations.30min': '30 minutes',
    'booking.form.durations.1hour': '1 hour',
    'booking.form.durations.1_5hour': '1.5 hours',
    'booking.form.durations.2hours': '2 hours',
    'booking.form.durations.3hours': '3 hours',
    'booking.form.durations.custom': 'Custom',
    'booking.confirmed.title': 'Booking Confirmed - REWD',
    'booking.confirmed.subtitle': 'Arrr! Thanks fer bookin\'! I\'ll be in touch soon.',
    'booking.received.title': 'Message in a Bottle Received!',
    'booking.received.description': 'Thanks fer wantin\' to hire me ship! Ye\'ll hear back within 24 hours, yarr!',
    'booking.received.backHome': 'Back to Port',
    'booking.hero.title': 'Hire Me Ship',
    'booking.hero.description': 'Ready to elevate yer event with world-class beatboxin\'? Let\'s create an unforgettable voyage together, arrr!',
    'booking.request.title': 'Request a Booking',
    'booking.request.description': 'Fill out the form below and I\'ll send a parrot back with a custom quote within 24 hours.',
    
    // Event Types
    'event.private': 'Private Gathering',
    'event.corporate': 'Merchant Event',
    'event.festival': 'Festival/Concert',
    'event.competition': 'Battle/Duel',
    'event.workshop': 'Workshop/Masterclass',
    
    // Press Kit
    'presskit.title': 'Wanted Posters - Cap\'n REWD',
    'presskit.subtitle': 'Download high-resolution wanted posters, tales, and technical requirements fer REWD, Sweden\'s finest beatboxin\' pirate.',
    'presskit.heading': 'Wanted Posters',
    'presskit.description': 'Professional resources fer journalists, event captains, and industry folk.',
    'presskit.quickFacts': 'Quick Facts, Matey',
    'presskit.facts.viceChampion': 'Vice Champion',
    'presskit.facts.performances': 'Performances',
    'presskit.facts.yearsProfessional': 'Years Sailin\'',
    'presskit.facts.style': 'Style',
    'presskit.facts.styleValue': 'Hip-Hop / EDM',
    'presskit.tabs.photos': 'Portraits',
    'presskit.tabs.biography': 'Me Tale',
    'presskit.tabs.achievements': 'Conquests',
    'presskit.tabs.technical': 'Ship Requirements',
    'presskit.photos.title': 'Wanted Posters',
    'presskit.photos.description': 'High-resolution portraits fer yer use. All portraits be available fer editorial plunderin\'.',
    'presskit.photos.creditRequired': 'Credit the Artist:',
    'presskit.photos.creditDescription': 'When usin\' these portraits, credit the artist or walk the plank!',
    'presskit.photos.photoBy': 'Captured by:',
    'presskit.photos.download': 'Plunder It',
    'presskit.bio.title': 'Biography Versions',
    'presskit.bio.description': 'Choose from different length tales dependin\' on yer needs.',
    'presskit.bio.short': 'Short Tale (50 words)',
    'presskit.bio.medium': 'Medium Tale (150 words)',
    'presskit.bio.long': 'Full Epic (300+ words)',
    'presskit.bio.copyText': 'Copy to Scroll',
    'presskit.bio.comingSoon': 'Comin\' soon to these waters',
    'presskit.achievements.title': 'Battle Results & Treasure',
    'presskit.achievements.comingSoon': 'Comin\' soon, yarr!',
    'presskit.technical.title': 'Ship Requirements',
    'presskit.technical.description': 'Event captains can use this info to ensure optimal performance conditions.',
    'presskit.technical.categoryTitle': 'Technical Requirements',
    'presskit.technical.comingSoon': 'Comin\' soon',
    'presskit.technical.contactTitle': 'Contact fer Technical Matters',
    'presskit.technical.contactDescription': 'Fer venues with specific limitations or questions, send a parrot at least 48 hours before the event.',
    'presskit.technical.contactButton': 'Contact the Crew',
    
    // Videos
    'videos.title': 'Movin\' Pictures',
    'videos.subtitle': 'Watch REWD in action on the high seas',
    'videos.music': 'SEA SHANTIES',
    'videos.videos': 'MOVIN\' PICTURES',
    'videos.count': 'Videos',
    'videos.viceChampion': 'Vice-Champion',
    'videos.shows': 'Shows',
    
    // Competitions
    'competitions.title': 'Battle Timeline - Cap\'n REWD\'s Conquests',
    'competitions.subtitle': 'Explore REWD\'s battle journey across the seven seas. From local tavern battles to international ship duels.',
    'competitions.champion': 'CHAMPION',
    'competitions.timeline': 'VOYAGE LOG',
    'competitions.yearsPro': 'Years Sailin\'',
    'competitions.viceChampion': 'Vice-Champion',
    'competitions.competitions': 'Battles',
    'competitions.battleHistory': 'BATTLE HISTORY',
    'competitions.archiveComingSoon': 'Battle Archive Comin\' Soon',
    'competitions.archiveDescription': 'REWD\'s complete voyage log be in preparation. From local tavern battles to international championships, witness the journey of Sweden\'s top beatboxin\' pirate.',
    'competitions.yearsExperience': 'Years Sailin\' the Seas',
    'competitions.stayTuned': 'Stay tuned fer the complete voyage log...',
    
    // Footer
    'footer.copyright': '© 2024 REWD - Cap\'n Vincent Söder Willhans. All rights reserved by the Pirate Code.',
    'footer.credit': 'Wanted posters require attribution when plundered.',
    
    // Common
    'common.loading': 'Hoistin\' the sails...',
    'common.error': 'Blimey! An error occurred!',
    'common.retry': 'Try Again, Matey',
    'common.close': 'Abandon Ship',
    'common.next': 'Onward!',
    'common.previous': 'Back the Ship',
  },
};

function getTranslation(key: string, language: Language): string {
  return translations[language]?.[key] || translations.en[key] || key;
}