import React, { useState } from 'react';
import '../style.css';
import '../App.css';

const ContactFAB = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className={`fab-container ${open ? 'open' : ''}`}>
      <button className="fab-main" onClick={() => setOpen(!open)} aria-label="Toggle Contact Options">
        {/* Toggle icon */}
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="#fff" viewBox="0 0 16 16">
          <path d="M1.885.511a1.745 1.745 0 0 1 
          2.61.163L6.29 2.98c.329.423.445.974.315 
          1.494l-.547 2.19a.68.68 0 0 0 
          .178.643l2.457 2.457a.68.68 0 0 0 
          .644.178l2.189-.547a1.75 1.75 0 0 
          1 1.494.315l2.306 
          1.794c.829.645.905 1.87.163 
          2.611l-1.034 1.034c-.74.74-1.846 
          1.065-2.877.702a18.6 18.6 0 0 
          1-7.01-4.42 18.6 18.6 0 0 
          1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/>
        </svg>
      </button>

      {open && (
        <>
          {/* PHONE */}
          <a href="tel:+917401660050" className="fab-action phone" title="Call">
            <span className="icon-wrapper">
              <svg className="icon-default" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#0075F6" viewBox="0 0 16 16">
                <path d="M3.654 1.328a.678.678 0 0 1 1.015-.063L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 
                .178.643l2.457 2.457a.68.68 0 0 0 
                .644.178l2.189-.547a1.75 1.75 0 0 
                1 1.494.315l2.306 1.794c.829.645.905 
                1.87.163 2.611l-1.034 1.034c-.74.74-1.846 
                1.065-2.877.702a18.6 18.6 0 0 
                1-7.01-4.42 18.6 18.6 0 0 
                1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/>
              </svg>
              <svg className="icon-hover" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#fff" viewBox="0 0 16 16">
                <path d="M3.654 1.328a.678.678 0 0 1 1.015-.063L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 
                .178.643l2.457 2.457a.68.68 0 0 0 
                .644.178l2.189-.547a1.75 1.75 0 0 
                1 1.494.315l2.306 1.794c.829.645.905 
                1.87.163 2.611l-1.034 1.034c-.74.74-1.846 
                1.065-2.877.702a18.6 18.6 0 0 
                1-7.01-4.42 18.6 18.6 0 0 
                1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/>
              </svg>
            </span>
          </a>

          {/* EMAIL */}
          <a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=thebestvisioncare@gmail.com" 
            className="fab-action email" 
            title="Email"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="icon-wrapper">
              <svg className="icon-default" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#0075F6" viewBox="0 0 16 16">
                <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 
                1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 
                1-2-2zm2-1a1 1 0 0 0-1 
                1v.217l7 4.2 7-4.2V4a1 1 0 0 
                0-1-1z"/>
              </svg>
              <svg className="icon-hover" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#fff" viewBox="0 0 16 16">
                <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 
                1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 
                1-2-2zm2-1a1 1 0 0 0-1 
                1v.217l7 4.2 7-4.2V4a1 1 0 0 
                0-1-1z"/>
              </svg>
            </span>
          </a>

          {/* LOCATION */}
          <a
            href="https://www.google.com/maps/search/?api=1&query=Shop+%233%2C+Best+Vision+Care%2C+commercial+block+4%2C+Kamarajar+St%2C+near+Sadhaanandha+puram%2C+SSM+Nagar%2C+Alappakam%2C+Alapakkam%2C+New+Perungalathur%2C+Chennai%2C+Tamil+Nadu+600063"
            className="fab-action location"
            target="_blank"
            rel="noopener noreferrer"
            title="Location"
          >
            <span className="icon-wrapper">
              <svg className="icon-default" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#0075F6" viewBox="0 0 16 16">
                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 
                6c0 4.314 6 10 6 
                10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
              </svg>
              <svg className="icon-hover" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#fff" viewBox="0 0 16 16">
                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 
                6c0 4.314 6 10 6 
                10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
              </svg>
            </span>
          </a>
        </>
      )}
    </div>
  );
};

export default ContactFAB;
