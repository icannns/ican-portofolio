import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const BackgroundAurora = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        // Detect if device is mobile/touch device
        const checkMobile = () => {
            setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0);
        };
        checkMobile();

        // Only enable mouse tracking on desktop
        if (!isMobile) {
            let rafId = null;
            const handleMouseMove = (e) => {
                if (rafId) return;
                rafId = requestAnimationFrame(() => {
                    setMousePosition({ x: e.clientX, y: e.clientY });
                    rafId = null;
                });
            };

            window.addEventListener('mousemove', handleMouseMove, { passive: true });
            return () => {
                window.removeEventListener('mousemove', handleMouseMove);
                if (rafId) cancelAnimationFrame(rafId);
            };
        }
    }, [isMobile]);

    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
            {/* Dark Mode Background Base */}
            <div className="absolute inset-0 bg-[#050515] dark:block hidden"></div>

            {/* Light Mode Background Base */}
            <div className="absolute inset-0 bg-gray-50 dark:hidden block"></div>

            {/* Animated Blobs - Optimized for Mobile */}
            <motion.div
                animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-cyan-500/20 dark:bg-cyan-500/20 rounded-full blur-[60px] md:blur-[100px] mix-blend-screen dark:mix-blend-screen"
                style={{ willChange: 'transform' }}
            />

            <motion.div
                animate={{
                    x: [0, -100, 0],
                    y: [0, 100, 0],
                    scale: [1, 1.5, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
                className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] md:w-[600px] md:h-[600px] bg-purple-500/20 dark:bg-purple-600/20 rounded-full blur-[70px] md:blur-[120px] mix-blend-screen dark:mix-blend-screen"
                style={{ willChange: 'transform' }}
            />

            <motion.div
                animate={{
                    x: [0, 50, 0],
                    y: [0, 50, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 5
                }}
                className="absolute bottom-[-10%] left-[20%] w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-blue-500/20 dark:bg-blue-600/20 rounded-full blur-[50px] md:blur-[90px] mix-blend-screen dark:mix-blend-screen"
                style={{ willChange: 'transform' }}
            />

            {/* Mouse Spotlight - Desktop Only */}
            {!isMobile && (
                <>
                    <div
                        className="absolute inset-0 transition-opacity duration-300 hidden md:block"
                        style={{
                            background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(29, 78, 216, 0.15), transparent 80%)`,
                            willChange: 'background',
                        }}
                    />

                    {/* Light Mode Specific Spotlight (Subtler) */}
                    <div
                        className="absolute inset-0 dark:hidden transition-opacity duration-300 hidden md:block"
                        style={{
                            background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(56, 189, 248, 0.1), transparent 80%)`,
                            willChange: 'background',
                        }}
                    />
                </>
            )}
        </div>
    );
};

export default BackgroundAurora;
