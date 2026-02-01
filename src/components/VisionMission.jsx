import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../style.css';
import '../App.css';
import GradientText from './GradientText';  // Import the GradientText component

const VisionMission = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="section bg-light" id="vision">
      <div className="container">

        {/* Vision */}
        <div className="row align-items-center mb-5 vision-row">
          <div className="col-md-6 vision-text-col" data-aos="fade-left">
            {/* Apply GradientText to the Vision Heading */}
            <h2 className="section-title vision-heading-text">
              <GradientText
                colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                animationSpeed={3}
                showBorder={false}
              >
                Our Vision
              </GradientText>
            </h2>
            <p className="text-justify vision-paragraph-text">
              We aim to provide high-quality eye care services to patients of all ages, ensuring they have access to the best treatments and solutions for their vision needs—comprehensive eye exams, prescription eyewear, contact lenses, and treatment of various eye conditions.
            </p>
          </div>
          <div className="col-md-6 vision-img-col" data-aos="fade-right">
            <img
              src="/Vission.jpg"
              alt="Our Vision for Excellence in Eye Care - Best Vision Care"
              className="img-fluid rounded vision-mission-img"
            />
          </div>
        </div>

        {/* Mission */}
        <div className="row align-items-center mission-row flex-md-row-reverse">
          <div className="col-md-6 mission-text-col" data-aos="fade-right">
            {/* Apply GradientText to the Mission Heading */}
            <h2 className="section-title mission-heading-text">
              <GradientText
                colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                animationSpeed={3}
                showBorder={false}
              >
                Our Mission
              </GradientText>
            </h2>
            <p className="text-justify mission-paragraph-text">
              Our experienced optometrists strive to deliver the best outcomes using the latest technology and treatments. We offer a wide selection of stylish and functional eyewear at affordable prices, helping everyone achieve optimal eye health and clear vision for a better quality of life.
            </p>
          </div>
          <div className="col-md-6 mission-img-col" data-aos="fade-left">
            <img
              src="/Mission.jpg"
              alt="Our Mission - Quality Eye Care and Eyewear for All"
              className="img-fluid rounded vision-mission-img"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default VisionMission;
