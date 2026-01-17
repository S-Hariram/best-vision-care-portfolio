import React from 'react';
import '../style.css';  // Assuming the styles will be in this file
import '../App.css';
import GradientText from './GradientText';  // Import the GradientText component

const Contact = () => {
  return (
    <section className="section contact-section" id="contact">
      <div className="container text-center" data-aos="fade-up">
        {/* Apply GradientText to the "Contact Us" heading */}
        <h2 className="contact-title">
          <GradientText
            colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
            animationSpeed={3}
            showBorder={false}
          >
            Contact Us
          </GradientText>
        </h2>

        {/* Phone Numbers */}
        <div className="contact-description">
          <span className="contact-icon">
            {/* Phone SVG icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="#0075F6" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877zM12.5 1a.5.5 0 0 1 .5.5V3h1.5a.5.5 0 0 1 0 1H13v1.5a.5.5 0 0 1-1 0V4h-1.5a.5.5 0 0 1 0-1H12V1.5a.5.5 0 0 1 .5-.5" />
            </svg>
          </span>
          <div>
            <a href="tel:+917401660050" className="contact-info">+91 7401660050</a> /&nbsp;
            <a href="tel:+917401671844" className="contact-info">+91 7401671844</a>
          </div>
        </div>

        {/* Email Address */}
        <div className="contact-description">
          <span className="contact-icon">
            {/* Email SVG icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="#0075F6" viewBox="0 0 16 16">
              <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z" />
            </svg>
          </span>
          <a href="mailto:thebestvisioncare@gmail.com" className="contact-info">thebestvisioncare@gmail.com</a>
        </div>

        {/* Location Address - SSM Nagar */}
        <div className="contact-description">
          <span className="contact-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="#0075F6" className="bi bi-geo-alt-fill" viewBox="0 0 16 16">
              <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
            </svg>
          </span>
          <div className="contact-info">
            <p className="mb-0 font-bold text-blue-400"> Branch 1:</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Shop+%233%2C+Best+Vision+Care%2C+commercial+block+4%2C+Kamarajar+St%2C+near+Sadhaanandha+puram%2C+SSM+Nagar%2C+Alappakam%2C+Alapakkam%2C+New+Perungalathur%2C+Chennai%2C+Tamil+Nadu+600063"
              target="_blank"
              rel="noopener noreferrer"
              className="location-info"
            >
              Shop #3, Commercial Block 4, Kamarajar St, Near Sadhaanandha Puram, SSM Nagar, Alappakam, Alapakkam, New Perungalathur, Alappakkam, Chennai, Tamil Nadu 600063
            </a>
          </div>
        </div>

        {/* Location Address - Kolapakkam */}
        <div className="contact-description mt-4">
          <span className="contact-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="#0075F6" className="bi bi-geo-alt-fill" viewBox="0 0 16 16">
              <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
            </svg>
          </span>
          <div className="contact-info">
            <p className="mb-0 font-bold text-blue-400">Branch 2:</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=2%2C+Lakshmi+Nagar+Main+Rd%2C+near+Kolapakkam%2C+Lakshmi+Nagar%2C+Annai+Meenakshi+Nagar%2C+Kolapakkam%2C+Tamil+Nadu+600127"
              target="_blank"
              rel="noopener noreferrer"
              className="location-info"
            >
              2, Lakshmi Nagar Main Rd, near Kolapakkam, Lakshmi Nagar, Annai Meenakshi Nagar, Kolapakkam, Tamil Nadu 600127
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
