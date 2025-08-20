import rewdLogo from "@assets/Rewd logo_1755702000922.png";

export default function Footer() {
  return (
    <footer className="bg-rewd-black text-rewd-white py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center">
          <div className="mb-6 flex justify-center" data-testid="footer-logo">
            <img src={rewdLogo} alt="REWD" className="h-12 w-auto" />
          </div>
          <p className="text-gray-300 mb-8" data-testid="footer-tagline">Vincent Söder Willhans | Sweden's Top Beatboxer</p>
          
          <div className="flex justify-center space-x-6 mb-8" data-testid="footer-navigation">
            <a href="#about" className="text-gray-300 hover:text-rewd-red transition-all duration-300" data-testid="footer-nav-about">About</a>
            <a href="#portfolio" className="text-gray-300 hover:text-rewd-red transition-all duration-300" data-testid="footer-nav-portfolio">Portfolio</a>
            <a href="#performances" className="text-gray-300 hover:text-rewd-red transition-all duration-300" data-testid="footer-nav-performances">Performances</a>
            <a href="#reviews" className="text-gray-300 hover:text-rewd-red transition-all duration-300" data-testid="footer-nav-reviews">Reviews</a>
            <a href="#contact" className="text-gray-300 hover:text-rewd-red transition-all duration-300" data-testid="footer-nav-contact">Contact</a>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400" data-testid="footer-copyright">&copy; 2024 Vincent Söder Willhans (REWD). All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
