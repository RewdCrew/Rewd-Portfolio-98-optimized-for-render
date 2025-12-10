import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  publishedTime?: string;
  modifiedTime?: string;
}

const BASE_URL = "https://rewd-portfolio.com";

export function SEOHead({ 
  title = "REWD - Sweden's Top Beatboxer | Professional Beatboxing Services",
  description = "Vincent Söder Willhans (REWD) is Sweden's top beatboxer and Vice-Champion 2024. Book professional beatboxing performances for events, competitions, and entertainment.",
  image = `${BASE_URL}/og-image.jpg`,
  url = BASE_URL,
  type = 'website',
  publishedTime,
  modifiedTime
}: SEOHeadProps) {
  useEffect(() => {
    document.title = title;

    updateMeta('description', description);

    updateMeta('property', 'og:title', title);
    updateMeta('property', 'og:description', description);
    updateMeta('property', 'og:image', image);
    updateMeta('property', 'og:url', url);
    updateMeta('property', 'og:type', type);
    updateMeta('property', 'og:site_name', 'REWD Beatboxer');
    updateMeta('property', 'og:locale', 'en_US');

    updateMeta('name', 'twitter:card', 'summary_large_image');
    updateMeta('name', 'twitter:title', title);
    updateMeta('name', 'twitter:description', description);
    updateMeta('name', 'twitter:image', image);
    updateMeta('name', 'twitter:site', '@rewdbeatbox');

    updateMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    updateMeta('name', 'viewport', 'width=device-width, initial-scale=1');
    updateMeta('name', 'keywords', 'beatboxing, beatbox, Sweden, REWD, Vincent Söder Willhans, performance, entertainment, events, competition, vice-champion, Swedish beatboxer, hire beatboxer');
    updateMeta('name', 'author', 'Vincent Söder Willhans (REWD)');
    updateMeta('name', 'language', 'English');
    updateMeta('name', 'revisit-after', '7 days');
    updateMeta('name', 'geo.region', 'SE');
    updateMeta('name', 'geo.placename', 'Sweden');

    if (publishedTime) {
      updateMeta('property', 'article:published_time', publishedTime);
    }
    if (modifiedTime) {
      updateMeta('property', 'article:modified_time', modifiedTime);
    }

    updateCanonicalUrl(url);

    injectStructuredData();
  }, [title, description, image, url, type, publishedTime, modifiedTime]);

  return null;
}

function updateMeta(attribute: string, nameOrProperty: string, content?: string) {
  if (content !== undefined) {
    let meta = document.querySelector(`meta[${attribute}="${nameOrProperty}"]`);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute(attribute, nameOrProperty);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  } else {
    let meta = document.querySelector(`meta[name="${attribute}"]`);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', attribute);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', nameOrProperty);
  }
}

function updateCanonicalUrl(url: string) {
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);
}

function injectStructuredData() {
  const existingScripts = document.querySelectorAll('script[type="application/ld+json"]');
  existingScripts.forEach(script => script.remove());

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Vincent Söder Willhans",
    "alternateName": "REWD",
    "description": "Sweden's top beatboxer and Vice-Champion 2024. Professional beatboxing artist available for performances, events, and entertainment.",
    "url": BASE_URL,
    "image": `${BASE_URL}/og-image.jpg`,
    "sameAs": [
      "https://www.instagram.com/rewdbeatbox",
      "https://www.youtube.com/@rewdbeatbox",
      "https://www.tiktok.com/@rewdbeatbox"
    ],
    "jobTitle": "Professional Beatboxer",
    "nationality": {
      "@type": "Country",
      "name": "Sweden"
    },
    "knowsAbout": ["Beatboxing", "Music Performance", "Entertainment", "Live Shows"],
    "award": [
      "Swedish Beatbox Vice-Champion 2024"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "REWD - Professional Beatboxer",
    "url": BASE_URL,
    "description": "Official website of REWD (Vincent Söder Willhans), Sweden's top beatboxer.",
    "inLanguage": ["en", "sv", "es", "fr", "de", "it", "pt", "zh", "ja"],
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${BASE_URL}/?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "PerformingGroup",
    "name": "REWD Beatbox",
    "url": BASE_URL,
    "logo": `${BASE_URL}/logo.png`,
    "description": "Professional beatboxing entertainment for events, corporate functions, and private parties.",
    "foundingLocation": {
      "@type": "Place",
      "name": "Sweden"
    },
    "genre": "Beatbox",
    "member": {
      "@type": "Person",
      "name": "Vincent Söder Willhans",
      "alternateName": "REWD"
    }
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "REWD Beatbox Entertainment",
    "description": "Professional beatboxing services for events, parties, and corporate entertainment in Sweden and internationally.",
    "url": BASE_URL,
    "telephone": "",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "SE"
    },
    "priceRange": "$$",
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": 59.3293,
        "longitude": 18.0686
      },
      "geoRadius": "5000"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Beatboxing Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Live Beatbox Performance"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Corporate Entertainment"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Private Event Entertainment"
          }
        }
      ]
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": BASE_URL
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Shop",
        "item": `${BASE_URL}/shop`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Book",
        "item": `${BASE_URL}/book`
      }
    ]
  };

  const schemas = [personSchema, websiteSchema, organizationSchema, localBusinessSchema, breadcrumbSchema];
  
  schemas.forEach((schema, index) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = `structured-data-${index}`;
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  });
}

export function ProductSEO({ 
  name, 
  description, 
  price, 
  image, 
  currency = 'SEK',
  availability = 'InStock'
}: {
  name: string;
  description: string;
  price: number;
  image: string;
  currency?: string;
  availability?: 'InStock' | 'OutOfStock' | 'PreOrder';
}) {
  useEffect(() => {
    const existingProductSchema = document.querySelector('script#product-structured-data');
    if (existingProductSchema) {
      existingProductSchema.remove();
    }

    const productSchema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": name,
      "description": description,
      "image": image,
      "brand": {
        "@type": "Brand",
        "name": "REWD"
      },
      "offers": {
        "@type": "Offer",
        "price": price,
        "priceCurrency": currency,
        "availability": `https://schema.org/${availability}`,
        "seller": {
          "@type": "Organization",
          "name": "REWD Beatbox"
        }
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'product-structured-data';
    script.textContent = JSON.stringify(productSchema);
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.querySelector('script#product-structured-data');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [name, description, price, image, currency, availability]);

  return null;
}

export function EventSEO({
  name,
  description,
  startDate,
  endDate,
  location,
  image
}: {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  location: string;
  image?: string;
}) {
  useEffect(() => {
    const existingEventSchema = document.querySelector('script#event-structured-data');
    if (existingEventSchema) {
      existingEventSchema.remove();
    }

    const eventSchema = {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": name,
      "description": description,
      "startDate": startDate,
      "endDate": endDate || startDate,
      "location": {
        "@type": "Place",
        "name": location
      },
      "performer": {
        "@type": "Person",
        "name": "REWD (Vincent Söder Willhans)"
      },
      "organizer": {
        "@type": "Organization",
        "name": "REWD Beatbox"
      },
      "image": image || `${BASE_URL}/og-image.jpg`,
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode"
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'event-structured-data';
    script.textContent = JSON.stringify(eventSchema);
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.querySelector('script#event-structured-data');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [name, description, startDate, endDate, location, image]);

  return null;
}
