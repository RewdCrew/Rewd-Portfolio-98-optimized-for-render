import React from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import OptimizedImage from "./optimized-image";

const rewdPortrait = "/assets/rewd-1_1755701488976.jpg";
const rewdStudio = "/assets/rewd-3 (1)_1755701492531.jpg";
const rewdCompetition = "/assets/DSC_6158_1755701501054.jpg";
const rewdPerformance = "/assets/_DSC8111_WEBB_1755701524770.jpg";
const rewdStage = "/assets/DSC_6541_WEBB (1)_1755701556126.jpg";
const rewdNew = "/assets/IMG_4690_1755701829353.jpeg";

export default function PortfolioSection() {
  const [selectedImage, setSelectedImage] = React.useState<number | null>(null);
  const [touchStart, setTouchStart] = React.useState<number | null>(null);
  const [touchEnd, setTouchEnd] = React.useState<number | null>(null);
  const [loadedImages, setLoadedImages] = React.useState<Set<number>>(new Set());
  const [isAnimating, setIsAnimating] = React.useState<boolean>(false);
  const [direction, setDirection] = React.useState<number>(0);

  const portfolioImages = [
    {
      src: rewdStudio,
      alt: "Rewd in studio recording session",
      title: "Studio Session",
      photographer: "Jens Rydén",
      location: "Taken at Imagine Sweden 2024, Falun."
    },
    {
      src: rewdCompetition,
      alt: "Rewd at beatbox competition",
      title: "Competition",
      photographer: "Chrestian Willhans",
      location: "Taken at The Swedish Beatbox Championship 2025, Borlänge."
    },
    {
      src: rewdPortrait,
      alt: "Rewd live performance with dramatic lighting",
      title: "Live Performance",
      photographer: "Jens Rydén",
      location: "Taken at Imagine Sweden 2025, Falun."
    },
    {
      src: rewdNew,
      alt: "Rewd latest performance",
      title: "Latest Performance",
      photographer: "Yanal",
      location: "Taken at Broken Dreams performing with Trainspotters 2025, Borlänge."
    },
    {
      src: rewdPerformance,
      alt: "Rewd performing on stage",
      title: "Stage Performance",
      photographer: null,
      location: "Taken at Imagine Sweden 2025, Sandviken."
    },
    {
      src: rewdStage,
      alt: "Rewd full stage performance",
      title: "Full Performance",
      photographer: "Maria G Nilsson",
      location: "Taken at Imagine Sweden, Falun."
    }
  ];

  const handleClick = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    setSelectedImage(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const goToPrevious = () => {
    if (isAnimating || selectedImage === null) return;
    setIsAnimating(true);
    setDirection(1);
    const newIndex = (selectedImage - 1 + portfolioImages.length) % portfolioImages.length;
    setSelectedImage(newIndex);
    setTimeout(() => setIsAnimating(false), 400);
  };

  const goToNext = () => {
    if (isAnimating || selectedImage === null) return;
    setIsAnimating(true);
    setDirection(-1);
    const newIndex = (selectedImage + 1) % portfolioImages.length;
    setSelectedImage(newIndex);
    setTimeout(() => setIsAnimating(false), 400);
  };

  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => new Set([...Array.from(prev), index]));
  };

  const getPrevIndex = (current: number) => {
    return current === 0 ? portfolioImages.length - 1 : current - 1;
  };

  const getNextIndex = (current: number) => {
    return current === portfolioImages.length - 1 ? 0 : current + 1;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') goToPrevious();
    if (e.key === 'ArrowRight') goToNext();
  };

  // Global keyboard navigation
  React.useEffect(() => {
    const handleGlobalKeyPress = (e: KeyboardEvent) => {
      if (selectedImage !== null) {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goToPrevious();
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          goToNext();
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyPress);
    return () => window.removeEventListener('keydown', handleGlobalKeyPress);
  }, [selectedImage]);

  // Touch/swipe detection
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && selectedImage !== null) {
      goToNext();
    }
    if (isRightSwipe && selectedImage !== null) {
      goToPrevious();
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-rewd-black">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-5xl font-black text-rewd-white mb-4 text-center" data-testid="portfolio-title">
          <span className="text-rewd-red">Portfolio</span>
        </h2>
        <p className="text-xl text-gray-300 text-center mb-12" data-testid="portfolio-subtitle">A collection of his best performances and moments</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="portfolio-grid">
          {portfolioImages.map((image, index) => (
            <div 
              key={index}
              className="relative group overflow-hidden rounded-2xl hover-scale transition-all duration-300 cursor-pointer aspect-[4/3]"
              data-testid={`portfolio-item-${index}`}
              onClick={(e) => handleClick(e, index)}
            >
              <OptimizedImage
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

        {/* Carousel Modal */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center"
              onClick={closeModal}
              onKeyDown={handleKeyPress}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              tabIndex={0}
              data-testid="portfolio-modal"
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-20 bg-rewd-red text-white p-2 rounded-full hover:bg-rewd-red/80 transition-all duration-300"
                data-testid="modal-close-button"
              >
                <X className="w-6 h-6" />
              </button>
              
              {/* Image counter */}
              <div className="absolute top-4 left-4 z-20 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                {selectedImage + 1} / {portfolioImages.length}
              </div>

              {/* Carousel Container */}
              <div className="relative w-full max-w-7xl h-[80vh] flex items-center justify-center overflow-hidden px-4 md:px-20">
                {/* Previous Arrow */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    goToPrevious();
                  }}
                  className="absolute left-2 md:left-4 z-20 bg-rewd-red/80 hover:bg-rewd-red text-white p-2 md:p-3 rounded-full transition-all duration-300"
                  data-testid="modal-prev-button"
                >
                  <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                </button>

                {/* Next Arrow */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    goToNext();
                  }}
                  className="absolute right-2 md:right-4 z-20 bg-rewd-red/80 hover:bg-rewd-red text-white p-2 md:p-3 rounded-full transition-all duration-300"
                  data-testid="modal-next-button"
                >
                  <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>

                {/* Images Carousel - Smooth Sliding */}
                <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                  <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                      key={selectedImage}
                      custom={direction}
                      initial={{ x: direction > 0 ? "-100%" : "100%", opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: direction > 0 ? "100%" : "-100%", opacity: 0 }}
                      transition={{
                        x: { type: "tween", ease: [0.32, 0.72, 0, 1], duration: 0.4 },
                        opacity: { duration: 0.3 }
                      }}
                      className="absolute inset-0 flex flex-col items-center justify-center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <img
                        src={portfolioImages[selectedImage].src}
                        alt={portfolioImages[selectedImage].alt}
                        className="max-w-[90vw] md:max-w-[50vw] max-h-[50vh] md:max-h-[60vh] object-contain rounded-lg shadow-2xl"
                        data-testid="modal-image"
                        draggable={false}
                        onLoad={() => handleImageLoad(selectedImage)}
                      />
                      
                      {/* Image Info */}
                      <div className="mt-4 md:mt-6 text-center max-w-2xl px-4">
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2" data-testid="modal-title">
                          {portfolioImages[selectedImage].title}
                        </h3>
                        <p className="text-sm md:text-base text-gray-300 mb-1" data-testid="modal-location">
                          {portfolioImages[selectedImage].location}
                        </p>
                        {portfolioImages[selectedImage].photographer && (
                          <p className="text-xs md:text-sm text-gray-400" data-testid="modal-photographer">
                            Photo by: {portfolioImages[selectedImage].photographer}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                  
                  {/* Side Preview Images - Hidden on mobile */}
                  <div className="hidden md:block absolute left-8 top-1/2 -translate-y-1/2 opacity-30 hover:opacity-50 transition-opacity cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      goToPrevious();
                    }}
                  >
                    <img
                      src={portfolioImages[getPrevIndex(selectedImage)].src}
                      alt="Previous"
                      className="w-32 h-48 object-cover rounded-lg"
                      onLoad={() => handleImageLoad(getPrevIndex(selectedImage))}
                    />
                  </div>
                  
                  <div className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 opacity-30 hover:opacity-50 transition-opacity cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      goToNext();
                    }}
                  >
                    <img
                      src={portfolioImages[getNextIndex(selectedImage)].src}
                      alt="Next"
                      className="w-32 h-48 object-cover rounded-lg"
                      onLoad={() => handleImageLoad(getNextIndex(selectedImage))}
                    />
                  </div>
                </div>
              </div>
              
              {/* Preload all images */}
              <div className="hidden">
                {portfolioImages.map((img, idx) => (
                  <img 
                    key={idx} 
                    src={img.src} 
                    alt="" 
                    onLoad={() => handleImageLoad(idx)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
