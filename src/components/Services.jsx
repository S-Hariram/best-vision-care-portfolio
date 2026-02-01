import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../style.css';
import '../App.css';
import GradientText from './GradientText';  // Import the GradientText component

const services = [
  {
    img: '/AR_machine.jpeg',
    title: 'Eye Examination',
    desc: (
      <>
        <p>Regular eye exams detect vision problems early and ensure optimal health.</p>
        <ul className="text-left pl-4">
          <li><strong>Comprehensive Eye Exam:</strong> Assessing vision, eye health, and detecting potential issues.</li>
          <li><strong>Visual Acuity Test:</strong> Measuring sharpness and clarity of vision.</li>
          <li><strong>Refraction Test:</strong> Determining prescription for glasses or contact lenses.</li>
          <li><strong>Glaucoma Screening:</strong> Detecting potential glaucoma risk.</li>
          <li><strong>Cataract Screening:</strong> Identifying cataract development.</li>
        </ul>
      </>
    ),
  },
  {
    img: '/Eye photo.jpg',
    title: 'Optical Services',
    desc: (
      <>
        <p>We provide a comprehensive range of optical solutions to suit your vision needs:</p>
        <ul className="text-left pl-4">
          <li><strong>Spectacle Lenses:</strong> Providing single vision, bifocal, and progressive lenses.</li>
          <li><strong>Contact Lenses:</strong> Offering daily, monthly, and toric lenses with all leading brands.</li>
          <li><strong>Frame Selection:</strong> Showcasing a wide range of stylish frames.</li>
          <li><strong>Lens Coatings:</strong> Applying anti-reflective, scratch-resistant, and UV protection coatings.</li>
          <li><strong>Repair and Adjustment:</strong> Servicing and repairing existing glasses.</li>
        </ul>
      </>
    ),
  },
  {
    img: '/Carrera.jpg',
    title: 'Spectacles',
    desc: (
      <>
        <p>Stylish and effective, our branded spectacles provide comfort and style.</p>
        <ul className="text-left pl-4">
          <li><strong>Single Vision Lenses:</strong> Ideal for reading or distance vision.</li>
          <li><strong>Bifocal Lenses:</strong> Two-in-one lenses for near and far vision.</li>
          <li><strong>Progressive Lenses:</strong> Seamless transition between multiple focal points.</li>
          <li><strong>Anti-Reflective & Scratch-Resistant Coatings:</strong> For clarity and durability.</li>
          <li><strong>Branded Frames:</strong> Options from Carrera, Ray-Ban, Oakley, Titan Eye+, and more.</li>
        </ul>
      </>
    ),
  },
  {
    img: '/Child care.jpeg',
    title: 'Pediatric Eye Care',
    desc: (
      <>
        <p>Specialized care for children’s vision needs, ensuring healthy eye development and early detection of issues.</p>
        <ul className="text-left pl-4">
          <li><strong>Vision Screening:</strong> Identifying common issues like myopia, hyperopia, and astigmatism.</li>
          <li><strong>Eye Coordination Tests:</strong> Checking for lazy eye (amblyopia) and strabismus.</li>
          <li><strong>Prescription Glasses:</strong> Kid-friendly, durable frames for clear and comfortable vision.</li>
          <li><strong>Preventive Eye Health:</strong> Monitoring and promoting lifelong healthy eyesight.</li>
          <li><strong>Child-Friendly Environment:</strong> A calm, engaging space to reduce exam anxiety.</li>
        </ul>
      </>
    ),
  },
];

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section className="section bg-light" id="services">
      <div className="container text-center">
        {/* Apply GradientText to the "Our Services" heading */}
        <h2 data-aos="fade-up">
          <GradientText
            colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
            animationSpeed={3}
            showBorder={false}
          >
            Our Services
          </GradientText>
        </h2>

        <div className="services-grid mt-4">
          {services.map((service, index) => (
            <div
              className={`service-row ${index % 2 !== 0 ? 'reverse-mobile' : ''}`}
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 300}
            >
              <div
                className="service-img bounce-delayed"
                style={{ animationDelay: `${index * 2}s` }}
              >
                <img src={service.img} alt={`${service.title} - Best Vision Care Chennai`} />
              </div>
              <div className="service-text">
                {/* Apply GradientText to each service title */}
                <h5>
                  <GradientText
                    colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                    animationSpeed={3}
                    showBorder={false}
                  >
                    {service.title}
                  </GradientText>
                </h5>
                <div>{service.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
