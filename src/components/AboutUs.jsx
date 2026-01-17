import React from 'react';
import 'aos/dist/aos.css';
import '../style.css';
import '../App.css';
import GradientText from './GradientText';  // Import the GradientText component

const AboutUs = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-box" data-aos="fade-up">
          <h2 className="mb-4">
            {/* Wrap the heading text with GradientText component */}
            <GradientText
              colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
              animationSpeed={3}  // Speed of the gradient animation
              showBorder={false}  // Set to true if you want a border
            >
              About Us
            </GradientText>
          </h2>
          <p>
            Best Vision Care is a trusted eye care provider with over 20 years of expertise in delivering quality optical and eye testing services.
            We are committed to enhancing vision and providing personalized care through state-of-the-art eye diagnostic technology and a comprehensive range of spectacles, contact lenses, and vision aids.
            Our vision is to revolutionize eye care by making it accessible, affordable, and customer-centric, ensuring better sight for everyone.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
