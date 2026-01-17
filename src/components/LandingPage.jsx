import React from 'react';
import { motion } from 'framer-motion';

const LandingPage = () => {
    return (
        <div className="landing-container relative w-full h-screen flex items-center justify-center overflow-hidden bg-slate-50">
            <style>
                {`
                .landing-img {
                    width: 100%;
                    height: 100vh;
                    object-fit: cover; /* Changed to cover for full screen fit */
                    object-position: center;
                    display: block;
                    z-index: 10;
                }
                
                @media (max-width: 768px) {
                    .landing-img {
                        height: auto;
                        max-height: 80vh;
                        margin-top: 20px;
                    }
                }
                `}
            </style>

            <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="relative w-full h-full flex items-center justify-center"
            >
                <img
                    src="/Best_Vision_care.png"
                    alt="Best Vision Care"
                    className="landing-img"
                />
            </motion.div>



            {/* Gradient Fade to Dark Theme */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#020617] to-transparent z-20 pointer-events-none" />
        </div>
    );
};

export default LandingPage;
