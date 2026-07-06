import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TOTAL_IMAGES = 10;
const IMAGES = [
  '/images/gallery/image1.jpg',
  '/images/gallery/image2.jpg',
  '/images/gallery/image3.jpg',
  '/images/gallery/image4.jpg',
  '/images/gallery/image5.jpg',
  '/images/gallery/image6.jpg',
  '/images/gallery/image7.jpg',
  '/images/gallery/image8.jpg',
  '/images/gallery/image9.jpg',
  '/images/gallery/logojpg.jpg',
];

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Navigation handlers
  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TOTAL_IMAGES) % TOTAL_IMAGES);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TOTAL_IMAGES);
  };

  // Auto-advance every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TOTAL_IMAGES);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const getImagePosition = (index: number) => {
    const diff = (index - activeIndex + TOTAL_IMAGES) % TOTAL_IMAGES;
    const isActive = diff === 0;
    const isNext = diff === 1;
    const isPrev = diff === TOTAL_IMAGES - 1;

    if (isActive) {
      return {
        zIndex: 30,
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
        rotateY: 0,
      };
    }

    if (isNext) {
      return {
        zIndex: 20,
        opacity: 0.6,
        scale: 0.75,
        x: 120,
        y: 40,
        rotateY: -30,
      };
    }

    if (isPrev) {
      return {
        zIndex: 20,
        opacity: 0.6,
        scale: 0.75,
        x: -120,
        y: 40,
        rotateY: 30,
      };
    }

    return {
      zIndex: 10,
      opacity: 0,
      scale: 0.5,
      x: 0,
      y: 100,
      rotateY: 0,
    };
  };

  return (
    <section
      ref={containerRef}
      id="gallery"
      className="relative w-full min-h-screen bg-[#050505] overflow-hidden flex items-center justify-center py-20"
    >
      {/* Aurora gradient background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `radial-gradient(ellipse 85% 65% at 8% 8%, rgba(175, 109, 255, 0.42), transparent 60%),
            radial-gradient(ellipse 75% 60% at 75% 35%, rgba(255, 235, 170, 0.55), transparent 62%),
            radial-gradient(ellipse 70% 60% at 15% 80%, rgba(255, 100, 180, 0.40), transparent 62%),
            radial-gradient(ellipse 70% 60% at 92% 92%, rgba(120, 190, 255, 0.45), transparent 62%),
            linear-gradient(180deg, rgba(5, 5, 5, 0.95) 0%, rgba(5, 5, 5, 0.98) 100%)`
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-amber-500 text-sm font-bold tracking-widest uppercase mb-4"
          >
            Portfolio
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-light text-white tracking-tight mb-4"
          >
            Recent Creations
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm md:text-base text-gray-300 max-w-lg leading-relaxed mx-auto"
          >
            A glimpse into the magical atmospheres we've styled for birthdays, weddings, baby showers and celebrations across the UK.
          </motion.p>
        </div>

        {/* Carousel */}
        <div className="relative h-96 mb-12 perspective">
          <div className="absolute inset-0 flex items-center justify-center">
            {IMAGES.map((image, index) => {
              const position = getImagePosition(index);
              return (
                <motion.div
                  key={index}
                  animate={{
                    opacity: position.opacity,
                    scale: position.scale,
                    x: position.x,
                    y: position.y,
                    zIndex: position.zIndex,
                  }}
                  transition={{
                    duration: 0.8,
                    type: 'spring',
                    stiffness: 100,
                    damping: 20,
                  }}
                  style={{
                    rotateY: position.rotateY,
                    perspective: '1000px',
                  }}
                  className="absolute w-48 h-64 md:w-64 md:h-80 rounded-2xl shadow-2xl overflow-hidden cursor-pointer"
                >
                  <img
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-8">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrev}
            className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl transition-shadow"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </motion.button>

          {/* Image counter */}
          <div className="flex items-center gap-3">
            {IMAGES.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveIndex(index)}
                animate={{
                  scale: index === activeIndex ? 1.2 : 1,
                  backgroundColor:
                    index === activeIndex ? '#8b5cf6' : '#d1d5db',
                }}
                transition={{ duration: 0.3 }}
                className="w-2 h-2 rounded-full transition-colors"
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl transition-shadow"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </motion.button>
        </div>

        {/* Image info */}
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="text-center mt-8 text-gray-600"
        >
          <p className="text-sm font-medium">
            Image {activeIndex + 1} of {TOTAL_IMAGES}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
