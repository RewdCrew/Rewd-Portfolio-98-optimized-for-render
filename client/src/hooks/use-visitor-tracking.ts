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

      let geoData: any = null;

      try {
        // Try to get geolocation data with a timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 second timeout
        
        const geoResponse = await fetch('https://ipapi.co/json/', {
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        
        if (geoResponse.ok) {
          geoData = await geoResponse.json();
          // Check if we got an error response from ipapi
          if (geoData.error) {
            console.warn('Geolocation API error:', geoData.reason || geoData.error);
            geoData = null;
          }
        }
      } catch (error) {
        console.warn('Geolocation fetch failed, will track without location:', error);
      }

      // Always track the visit (with or without geo data)
      try {
        await fetch('/api/track-visit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ipAddress: geoData?.ip || null,
            country: geoData?.country_name || null,
            countryCode: geoData?.country_code || null,
            city: geoData?.city || null,
            userAgent: navigator.userAgent,
            path: location,
          }),
        });

        // Mark this session as tracked
        sessionStorage.setItem('visit_tracked', 'true');
      } catch (error) {
        console.error('Failed to track visit:', error);
      }
    };

    trackVisit();
  }, []); // Only run once on mount
}
