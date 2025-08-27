import { Instagram, Youtube, Music, Mail, Phone } from 'lucide-react';
import { SiTiktok, SiSpotify } from 'react-icons/si';

interface SocialLinksProps {
  variant?: 'default' | 'footer';
  className?: string;
}

export function SocialLinks({ variant = 'default', className = '' }: SocialLinksProps) {
  const links = [
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://instagram.com/rewd_beatbox',
      color: 'hover:text-pink-500',
    },
    {
      name: 'YouTube',
      icon: Youtube,
      href: 'https://youtube.com/@rewdofficial',
      color: 'hover:text-red-500',
    },
    {
      name: 'TikTok',
      icon: SiTiktok,
      href: 'https://tiktok.com/@rewd_beatbox',
      color: 'hover:text-black',
    },
    {
      name: 'Spotify',
      icon: SiSpotify,
      href: 'https://open.spotify.com/artist/rewd',
      color: 'hover:text-green-500',
    },
  ];

  const iconSize = variant === 'footer' ? 'w-5 h-5' : 'w-6 h-6';
  const containerClasses = variant === 'footer' 
    ? 'flex space-x-4'
    : 'flex space-x-6 justify-center';

  return (
    <div className={`${containerClasses} ${className}`} data-testid="social-links">
      {links.map((link) => {
        const IconComponent = link.icon;
        return (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-gray-600 transition-colors duration-300 ${link.color}`}
            aria-label={`Visit REWD's ${link.name}`}
            data-testid={`social-${link.name.toLowerCase()}`}
          >
            <IconComponent className={iconSize} />
          </a>
        );
      })}
    </div>
  );
}