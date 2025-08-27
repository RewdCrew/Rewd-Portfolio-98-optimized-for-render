import React, { useState } from "react";

export default function PerformancesSection() {
  const [hoveredVideo, setHoveredVideo] = useState<string | null>(null);
  
  const musicVideos = [
    {
      id: "mcz21B1MCrw",
      title: "Music Video #1"
    },
    {
      id: "pH_QeAJb2kc",
      title: "Music Video #2"
    },
    {
      id: "8OXwmfHjGqM",
      title: "Music Video #3"
    }
  ];

  return (
    <section id="performances" className="py-20 bg-background dark:bg-rewd-black">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-5xl font-black mb-4 text-center text-foreground" data-testid="performances-title">
          Featured <span className="text-rewd-red">Performances</span>
        </h2>
        <p className="text-xl text-muted-foreground text-center mb-12" data-testid="performances-subtitle">Watch his most memorable performances and music videos</p>
        
        <div className="space-y-12">
          
          {/* DreamHack Performance */}
          <div className="bg-card rounded-2xl p-8 shadow-lg hover-shadow transition-all duration-300" data-testid="dreamhack-performance">
            <h3 className="text-2xl font-bold mb-4 text-card-foreground" data-testid="dreamhack-title">DreamHack Performance for Tyler1</h3>
            <p className="text-muted-foreground mb-6" data-testid="dreamhack-description">A special beatbox performance at DreamHack for the legendary Tyler1</p>
            <div className="video-container rounded-xl overflow-hidden shadow-lg">
              <iframe 
                src="https://www.youtube-nocookie.com/embed/U1GyEgSOaJc?start=1" 
                title="DreamHack Performance for Tyler1" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
                data-testid="dreamhack-video"
              ></iframe>
            </div>
          </div>
          
          {/* Music Videos Section */}
          <div className="bg-rewd-black rounded-2xl p-8 shadow-lg" data-testid="music-videos-section">
            <h3 className="text-2xl font-bold text-rewd-white mb-8 text-center" data-testid="music-videos-title">Music Videos</h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              {musicVideos.map((video, index) => (
                <div 
                  key={index}
                  className="bg-gray-900 rounded-xl p-6 hover-scale transition-all duration-300"
                  data-testid={`music-video-${index}`}
                  onMouseEnter={() => setHoveredVideo(video.id)}
                  onMouseLeave={() => setHoveredVideo(null)}
                >
                  <h4 className="text-rewd-red font-bold mb-4" data-testid={`music-video-title-${index}`}>{video.title}</h4>
                  <div className="video-container rounded-lg overflow-hidden">
                    <iframe 
                      src={`https://www.youtube-nocookie.com/embed/${video.id}${hoveredVideo === video.id ? '?autoplay=1&mute=1' : ''}`} 
                      title={video.title} 
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                      allowFullScreen
                      data-testid={`music-video-iframe-${index}`}
                    ></iframe>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
