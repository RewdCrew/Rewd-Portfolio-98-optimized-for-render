import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export function SEOHead({ 
  title = "REWD - Sweden's Top Beatboxer | Professional Beatboxing Services",
  description = "Vincent Söder Willhans (REWD) is Sweden's top beatboxer and Vice-Champion 2024. Book professional beatboxing performances for events, competitions, and entertainment.",
  image = "https://rewd-portfolio.com/og-image.jpg",
  url = "https://rewd-portfolio.com"
}: SEOHeadProps) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta description
    updateMeta('description', description);

    // Open Graph tags
    updateMeta('property', 'og:title', title);
    updateMeta('property', 'og:description', description);
    updateMeta('property', 'og:image', image);
    updateMeta('property', 'og:url', url);
    updateMeta('property', 'og:type', 'website');

    // Twitter Card tags
    updateMeta('name', 'twitter:card', 'summary_large_image');
    updateMeta('name', 'twitter:title', title);
    updateMeta('name', 'twitter:description', description);
    updateMeta('name', 'twitter:image', image);

    // Additional SEO tags
    updateMeta('name', 'robots', 'index, follow');
    updateMeta('name', 'viewport', 'width=device-width, initial-scale=1');
    updateMeta('name', 'keywords', 'beatboxing, beatbox, Sweden, REWD, Vincent Söder Willhans, performance, entertainment, events, competition, vice-champion');
  }, [title, description, image, url]);

  return null;
}

function updateMeta(attribute: string, nameOrProperty: string, content?: string) {
  // If content is provided, it's for meta tags with name/property attributes
  if (content !== undefined) {
    let meta = document.querySelector(`meta[${attribute}="${nameOrProperty}"]`);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute(attribute, nameOrProperty);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  } else {
    // For meta tags like description where nameOrProperty is the content
    let meta = document.querySelector(`meta[name="${attribute}"]`);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', attribute);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', nameOrProperty);
  }
}