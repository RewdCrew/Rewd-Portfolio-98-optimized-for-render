import rewdPortrait from "@assets/rewd-1_1755701488976.jpg";
import rewdStudio from "@assets/rewd-3 (1)_1755701492531.jpg";
import rewdCompetition from "@assets/DSC_6158_1755701501054.jpg";
import rewdPerformance from "@assets/_DSC8111_WEBB_1755701524770.jpg";
import rewdStage from "@assets/DSC_6541_WEBB (1)_1755701556126.jpg";
import rewdNew from "@assets/IMG_4690_1755701829353.jpeg";

export default function PortfolioSection() {
  const portfolioImages = [
    {
      src: rewdPortrait,
      alt: "Rewd live performance with dramatic lighting",
      title: "Live Performance",
      photographer: "Jens Rydén"
    },
    {
      src: rewdStudio,
      alt: "Rewd in studio recording session",
      title: "Studio Session",
      photographer: "Jens Rydén"
    },
    {
      src: rewdCompetition,
      alt: "Rewd at beatbox competition",
      title: "Competition",
      photographer: "Chrestian Willhans"
    },
    {
      src: rewdPerformance,
      alt: "Rewd performing on stage",
      title: "Stage Performance",
      photographer: null
    },
    {
      src: rewdStage,
      alt: "Rewd full stage performance",
      title: "Full Performance",
      photographer: "Maria G Nilsson"
    },
    {
      src: rewdNew,
      alt: "Rewd latest performance",
      title: "Latest Performance",
      photographer: "Yanal"
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-rewd-black">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-5xl font-black text-rewd-white mb-4 text-center" data-testid="portfolio-title">
          My <span className="text-rewd-red">Portfolio</span>
        </h2>
        <p className="text-xl text-gray-300 text-center mb-12" data-testid="portfolio-subtitle">A collection of my best performances and moments</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="portfolio-grid">
          {portfolioImages.map((image, index) => (
            <div 
              key={index}
              className="relative group overflow-hidden rounded-2xl hover-scale transition-all duration-300 cursor-pointer"
              data-testid={`portfolio-item-${index}`}
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-rewd-red/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <p className="text-rewd-white font-bold text-lg" data-testid={`portfolio-title-${index}`}>{image.title}</p>
              </div>
              {image.photographer && (
                <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                  Photo: {image.photographer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
