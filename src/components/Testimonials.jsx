import React, { useEffect, useRef, useState } from 'react';
import '../style.css';
import '../App.css';
import GradientText from './GradientText';  // Import the GradientText component

const testimonials = [
  { name: 'John', message: 'I came with blurry vision and reading difficulty. The right lenses changed everything!' },
  { name: 'Sarah', message: 'Struggled with astigmatism. Thanks to the team, no more headaches or squinting!' },
  { name: 'Priya', message: 'I can\'t believe how much better I can see now!' },
  { name: 'Amit', message: 'Friendly staff & expert care. Highly recommend Best Vision Care!' },
  { name: 'Riya', message: 'Their warm approach and expertise stood out. I felt truly cared for!' },
];

const Testimonials = () => {
  const containerRef = useRef();
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !triggered) {
          setTriggered(true);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [triggered]);

  useEffect(() => {
    if (triggered) {
      // Set a delay before starting the scatter animation (for example, 1 second)
      setTimeout(() => {
        const boxes = containerRef.current.querySelectorAll('.testimonial-box');
        boxes.forEach((box, index) => {
          setTimeout(() => {
            box.classList.add('scatter');
          }, index * 600); // staggered delay for each testimonial
        });
      }, 1000); // 1-second initial delay before the scatter animation starts
    }
  }, [triggered]);

  return (
    <section className="section bg-light" id="testimonials">
      <div className="container">
        {/* Apply GradientText to the "Success Stories" title */}
        <h2 className="text-center mb-5">
          <GradientText
            colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
            animationSpeed={3}
            showBorder={false}
          >
            Success Stories
          </GradientText>
        </h2>
        <div className="testimonial-stack-container" ref={containerRef}>
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-box"
              style={{ zIndex: testimonials.length - index }}
            >
              <h5 className="text-primary">{testimonial.name}</h5>
              <p className="text-muted">"{testimonial.message}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
