export default function PortfolioSection() {
  const portfolioImages = [
    {
      src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Live performance",
      title: "Live Performance"
    },
    {
      src: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Studio recording",
      title: "Studio Session"
    },
    {
      src: "https://images.unsplash.com/photo-1506157786151-b8491531f063?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Concert crowd",
      title: "Festival Performance"
    },
    {
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Professional portrait",
      title: "Portrait Session"
    },
    {
      src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Behind the scenes",
      title: "Behind the Scenes"
    },
    {
      src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Competition stage",
      title: "Competition"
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
