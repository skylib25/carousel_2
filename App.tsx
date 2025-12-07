import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Slide1, Slide2, Slide3, Slide4, Slide5, Slide6 } from './components/Slides';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 6;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const renderSlide = () => {
    switch (currentSlide) {
      case 0: return <Slide1 />;
      case 1: return <Slide2 />;
      case 2: return <Slide3 />;
      case 3: return <Slide4 />;
      case 4: return <Slide5 />;
      case 5: return <Slide6 />;
      default: return <Slide1 />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-900 flex flex-col items-center justify-center p-4">
      {/* Header / Context */}
      <div className="text-white mb-6 text-center">
        <h1 className="text-2xl font-bold mb-2">Carousel Preview</h1>
        <p className="text-neutral-400 text-sm">1080x1080px (1:1 Ratio)</p>
      </div>

      {/* Main Mockup Container */}
      <div className="relative w-full max-w-[600px] shadow-2xl">
        
        {/* Slide Viewport */}
        <div className="aspect-square w-full relative group overflow-hidden rounded-xl border border-neutral-800">
          {renderSlide()}

          {/* Navigation Overlay */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 disabled:opacity-0"
            disabled={currentSlide === 0}
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 disabled:opacity-0"
            disabled={currentSlide === totalSlides - 1}
          >
            <ChevronRight size={24} />
          </button>

           {/* Slide Counter Overlay */}
           <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-sm text-white/90 text-xs px-3 py-1 rounded-full z-40 font-bold tracking-widest border border-white/10">
            {currentSlide + 1} / {totalSlides}
          </div>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="mt-8 flex gap-3 overflow-x-auto max-w-full pb-4 px-2">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-14 h-14 rounded-lg border-2 flex-shrink-0 transition-all ${
              currentSlide === idx ? 'border-[#FF6B5B] scale-110 opacity-100' : 'border-transparent opacity-40 hover:opacity-80'
            } bg-neutral-800 text-white flex items-center justify-center text-sm font-bold shadow-md`}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;