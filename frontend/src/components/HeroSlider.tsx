
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import slider1 from '../assets/slider_1.jpg';
import slider3 from '../assets/slider_3.jpg';
import slider7 from '../assets/slider7.jpg';
import slider9 from '../assets/slider9.jpg';

const slides = [
  {
    title: 'Excellence in Education',
    subtitle: 'NAAC Accredited with 902/1000 Score',
    description: 'Leading institution committed to quality education and holistic development',
    image: slider1
  },
  {
    title: 'World-Class Infrastructure',
    subtitle: 'State-of-the-Art Facilities',
    description: 'Modern labs, digital library, and advanced learning resources',
    image: slider3
  },
  {
    title: 'Expert Faculty',
    subtitle: 'Highly Qualified Professors',
    description: 'Dedicated faculty with extensive research and industry experience',
    image: slider7
  },
  {
    title: 'Outstanding Placements',
    subtitle: '85%+ Placement Record',
    description: 'Strong industry partnerships and comprehensive career support',
    image: slider9
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };


  return (
    <div className="relative h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={slides[currentSlide].image}
          alt={slides[currentSlide].title}
          className="w-full h-full object-cover transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-black/60 transition-all duration-1000" />
      </div>

      <div className="relative h-full flex items-center justify-center">
        <div className="container mx-auto px-6 text-center">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ${
                index === currentSlide
                  ? 'opacity-100 transform translate-y-0'
                  : 'opacity-0 transform translate-y-10 absolute'
              }`}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-in">
                {slide.title}
              </h1>
              <h2 className="text-2xl md:text-4xl text-blue-300 mb-6 animate-fade-in-delay">
                {slide.subtitle}
              </h2>
              <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto animate-fade-in-delay-2">
                {slide.description}
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all"
        >
          <ChevronLeft className="text-white" size={32} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all"
        >
          <ChevronRight className="text-white" size={32} />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
