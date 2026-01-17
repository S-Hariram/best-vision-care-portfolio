import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IntroAnimation = ({ onComplete }) => {
    const [stage, setStage] = useState(0);

    useEffect(() => {
        // Stage 1: Initial load
        const timer1 = setTimeout(() => setStage(1), 1000);
        // Stage 2: Logo Reveal
        const timer2 = setTimeout(() => setStage(2), 2500);
        // Stage 3: Exit
        const timer3 = setTimeout(() => {
            onComplete();
        }, 4000);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
        };
    }, [onComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#020617] text-white"
            initial={{ opacity: 1 }}
            exit={{ y: -1000, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
            <div className="relative overflow-hidden p-10">
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={stage >= 1 ? { y: 0, opacity: 1 } : {}}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-center"
                >
                    {/* Animated Line */}
                    <motion.div
                        className="h-1 bg-blue-500 mb-6"
                        initial={{ width: 0 }}
                        animate={stage >= 1 ? { width: "120px" } : { width: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    />

                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-center">
                        <span className="block text-slate-400 text-lg md:text-xl font-light mb-2 tracking-[0.2em] uppercase">
                            Welcome to
                        </span>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-teal-400 to-blue-500">
                            Best Vision Care
                        </span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={stage >= 1 ? { opacity: 0.6 } : {}}
                        transition={{ delay: 1 }}
                        className="mt-4 text-sm font-light tracking-wide text-blue-200"
                    >
                        SEE THE WORLD CLEARLY
                    </motion.p>
                </motion.div>
            </div>

            {/* Background Subtle Pulse */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{
                    background: [
                        "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1), transparent 50%)",
                        "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.15), transparent 60%)",
                        "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1), transparent 50%)"
                    ]
                }}
                transition={{ duration: 4, repeat: Infinity }}
            />
        </motion.div>
    );
};

export default IntroAnimation;
