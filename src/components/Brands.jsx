// src/components/Brands.jsx
import React, { useState } from 'react';
import '../style.css';
import '../App.css';
import GradientText from './GradientText';

const brands = [
  { name: 'Ray-Ban', src: '/RayBan.png' },
  { name: 'Mont Blanc', src: '/Mont blanc.jpg' },
  { name: 'Oakley', src: '/Oakley.jpg' },
  { name: 'Vogue', src: '/vogue.jpg' },
  { name: 'Carrera', src: '/Carrera.jpg' }
];

const Brands = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + brands.length) % brands.length);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % brands.length);
  };

  return (
    <section id="brands">
      <h2 className="mb-4">
        <GradientText
          colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
          animationSpeed={3}
          showBorder={false}
        >
          Our Brands
        </GradientText>
      </h2>

      {/* Full-width image after brand grid */}
      <div className="all-brands-image">
        <img src="/all brands.jpg" alt="All Brands" />
      </div>

      {/* Carousel section */}
      <div className="carousel-wrapper">
        <div className="carousel-content">
          <img
            key={`img-${currentIndex}`}
            src={brands[currentIndex].src}
            alt={`${brands[currentIndex].name} Eyewear - Available at Best Vision Care`}
            className="transition-all duration-300"
          />
          <p key={`text-${currentIndex}`} className="mt-3 text-2xl font-bold">
            {brands[currentIndex].name}
          </p>
        </div>

        <button onClick={handlePrev} className="carousel-btn prev">&#8249;</button>
        <button onClick={handleNext} className="carousel-btn next">&#8250;</button>
      </div>
    </section>
  );
};

export default Brands;
