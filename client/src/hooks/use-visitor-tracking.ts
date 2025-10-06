import { useEffect } from 'react';
import { useLocation } from 'wouter';

export function useVisitorTracking() {
  const [location] = useLocation();

  useEffect(() => {
    const trackVisit = async () => {
      // Check if we've already tracked this session
      const sessionTracked = sessionStorage.getItem('visit_tracked');
      if (sessionTracked) {
        return;
      }

      try {
        // Get geolocation data from ipapi.co (free tier: 1000 requests/day)
        const geoResponse = await fetch('https://ipapi.co/json/');
        const geoData = await geoResponse.json();

        // Track the visit
        await fetch('/api/track-visit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ipAddress: geoData.ip || null,
            country: geoData.country_name || null,
            countryCode: geoData.country_code || null,
            city: geoData.city || null,
            userAgent: navigator.userAgent,
            path: location,
          }),
        });

        // Mark this session as tracked
        sessionStorage.setItem('visit_tracked', 'true');
      } catch (error) {
        console.error('Failed to track visit:', error);
        
        // Even if geolocation fails, track basic visit
        try {
          await fetch('/api/track-visit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              userAgent: navigator.userAgent,
              path: location,
            }),
          });
          sessionStorage.setItem('visit_tracked', 'true');
        } catch (fallbackError) {
          console.error('Failed to track basic visit:', fallbackError);
        }
      }
    };

    trackVisit();
  }, []); // Only run once on mount
}
