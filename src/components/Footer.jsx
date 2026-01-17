import React from 'react';
import '../App.css';
import '../style.css';
import GradientText from './GradientText'; // Adjust path if needed

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#183B4E' }} className="text-dark text-center py-4">
      <div className="social-icons mb-3">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
          className="text-dark mx-2 fs-4"
          title="Facebook"
        >
          <i className="bi bi-facebook"></i>
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="text-dark mx-2 fs-4"
          title="Instagram"
        >
          <i className="bi bi-instagram"></i>
        </a>
        <a
          href="mailto:thebestvisioncare@gmail.com"
          className="text-dark mx-2 fs-4"
          title="Email"
        >
          <i className="bi bi-envelope-fill"></i>
        </a>
        <a
          href="tel:7401660050"
          className="text-dark mx-2 fs-4"
          title="Call"
        >
          <i className="bi bi-telephone-fill"></i>
        </a>
      </div>

      {/* GradientText for brand name */}
      <p className="mb-1">
        <GradientText
          colors={["#ffffff", "#ffcc00", "#ffffff", "#ffcc00", "#ffffff"]}
          animationSpeed={5}
        >

          &copy; 2025{' '}

        </GradientText>
        <GradientText
          colors={["#ffffff", "#ffcc00", "#ffffff", "#ffcc00", "#ffffff"]}
          hoverColors={["#ffff00", "#ff6600", "#ffffff", "#ff6600", "#ffff00"]}
          animationSpeed={5}
        >
          Best Vision Care
        </GradientText>
      </p>

      {/* GradientText for tagline */}
      <p className="mb-0" style={{ fontStyle: 'italic' }}>
        <GradientText
          colors={["#ffffff", "#ffcc00", "#ffffff", "#ffcc00", "#ffffff"]}
          hoverColors={["#ffff00", "#ff6600", "#ffffff", "#ff6600", "#ffff00"]}
          animationSpeed={5}
        >
          Crafted with ❤️ and clarity for your perfect vision
        </GradientText>
      </p>
    </footer>
  );
};

export default Footer;
