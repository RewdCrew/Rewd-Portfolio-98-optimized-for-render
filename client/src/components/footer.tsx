import { SiTiktok, SiInstagram, SiYoutube } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-rewd-black text-rewd-white py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center">
          <div className="mb-6 flex justify-center" data-testid="footer-logo">
            <img src="/rewd-logo.png" alt="REWD" className="h-12 w-auto" />
          </div>
          <p className="text-gray-300 mb-8" data-testid="footer-tagline">Vincent Söder Willhans | Sweden's Top Beatboxer</p>
          
          <div className="flex justify-center space-x-6 mb-8" data-testid="footer-navigation">
            <a href="#about" className="text-gray-300 hover:text-rewd-red transition-all duration-300" data-testid="footer-nav-about">About</a>
            <a href="#portfolio" className="text-gray-300 hover:text-rewd-red transition-all duration-300" data-testid="footer-nav-portfolio">Portfolio</a>
            <a href="#performances" className="text-gray-300 hover:text-rewd-red transition-all duration-300" data-testid="footer-nav-performances">Performances</a>
            <a href="#reviews" className="text-gray-300 hover:text-rewd-red transition-all duration-300" data-testid="footer-nav-reviews">Reviews</a>
          </div>
          
          <div className="mb-8" data-testid="footer-contact">
            <p className="text-rewd-red font-bold text-lg mb-2">Get in touch</p>
            <a 
              href="mailto:Vincent.willhans@gmail.com" 
              className="text-gray-300 hover:text-rewd-white transition-all duration-300"
              data-testid="footer-email"
            >
              Vincent.willhans@gmail.com
            </a>
          </div>
          
          <div className="flex justify-center space-x-6 mb-8" data-testid="footer-social">
            <a 
              href="https://www.tiktok.com/@rewd_beatbox" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-rewd-red transition-all duration-300 transform hover:scale-110" 
              data-testid="social-tiktok"
              aria-label="Follow REWD on TikTok"
            >
              <SiTiktok className="w-6 h-6" />
            </a>
            <a 
              href="https://www.instagram.com/rewd_beatbox/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-rewd-red transition-all duration-300 transform hover:scale-110" 
              data-testid="social-instagram"
              aria-label="Follow REWD on Instagram"
            >
              <SiInstagram className="w-6 h-6" />
            </a>
            <a 
              href="https://www.youtube.com/@RewdCrew/featured" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-rewd-red transition-all duration-300 transform hover:scale-110" 
              data-testid="social-youtube"
              aria-label="Subscribe to REWD on YouTube"
            >
              <SiYoutube className="w-6 h-6" />
            </a>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400" data-testid="footer-copyright">&copy; 2024 Vincent Söder Willhans (REWD). All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
