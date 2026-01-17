import React, { useState } from 'react';
import { Link } from 'react-scroll';
import { motion, useScroll, useSpring } from 'framer-motion';
import '../style.css';
import '../App.css';

const Navbar = () => {
  const { scrollYProgress } = useScroll();
  const [activeItem, setActiveItem] = useState('about');

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const navLinks = [
    ['About Us', 'about'],
    ['Vision & Mission', 'vision'],
    ['Services', 'services'],
    ['Brands', 'brands'],
    ['Why Choose Us', 'whychoose'],
    ['Testimonials', 'testimonials'],
    ['Contact', 'contact']
  ];

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-white origin-left z-[1001]"
        style={{ scaleX }}
      />
      <nav
        className="navbar navbar-expand-lg fixed-top w-full z-50 transition-all duration-300 shadow-lg"
        data-bs-theme="dark"
      >
        <div className="container-fluid">
          {/* Logo */}
          <img
            src="/Logo.png"
            alt="Logo"
            className="d-inline-block align-middle me-2 w-[50px] h-[50px] md:w-[60px] md:h-[60px]"
          />

          {/* Title - Static White Text */}
          <h1 id="title" className="mb-0 me-auto">
            <span className="text-white text-xl md:text-2xl font-bold tracking-wider drop-shadow-md">
              Best Vision Care
            </span>
          </h1>

          {/* Toggler Button for small screens */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Collapsible Menu */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto relative">
              {navLinks.map(([label, id]) => (
                <li className="nav-item relative" key={id}>
                  <Link
                    to={id}
                    spy={true}
                    smooth={true}
                    offset={-100} // Significant offset for fixed navbar
                    duration={500}
                    onSetActive={() => setActiveItem(id)}
                    className="nav-link cursor-pointer relative py-2 px-3 transition-colors duration-300"
                  >
                    <span className={`transition-colors duration-300 ${activeItem === id ? 'text-white' : 'text-white/70'}`}>
                      {label}
                    </span>

                    {/* Truly Moving Underline Indicator */}
                    {activeItem === id && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-0 right-0 h-1 bg-white rounded-full z-10"
                        initial={false}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};


export default Navbar;
