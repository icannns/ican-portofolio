import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile_new.jpg';
import { ArrowRight, Download, Code, TrendingUp, Hexagon, ShieldCheck } from 'lucide-react';

const Hero = () => {
    // Staggered Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.5,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        },
    };

    const imageVariants = {
        hidden: { opacity: 0, scale: 0.8, filter: "blur(10px)" },
        visible: {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            transition: { duration: 1.2, ease: "easeOut", delay: 1 }
        },
    };

    // Floating Icon Animation - Desktop Only
    const floatingIconVariants = {
        animate: {
            y: [0, -15, 0],
            rotate: [0, 5, -5, 0],
            transition: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
            }
        },
        initial: { y: 0, rotate: 0 }
    };

    // Hologram Card Animation - Desktop Only
    const hologramVariants = {
        animate: (custom) => ({
            y: [0, -10, 0],
            transition: {
                duration: custom || 3,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }),
        initial: { y: 0 }
    };

    return (
        <section id="home" className="min-h-[85vh] flex items-center justify-center pt-32 pb-12 lg:pt-32 lg:pb-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-20 relative z-10 w-full">
                <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-center justify-between">

                    {/* Text Content (Left on Desktop, Top on Mobile) */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="text-center lg:text-left relative order-1 lg:order-1 w-full lg:w-1/2"
                    >
                        {/* Floating Icon 1: Code */}
                        <motion.div
                            variants={floatingIconVariants}
                            animate="animate"
                            className="absolute -top-10 -left-10 text-cyan-500/30 dark:text-cyan-400/20 hidden lg:block"
                        >
                            <Code size={64} />
                        </motion.div>

                        <motion.h2 variants={itemVariants} className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white mb-4 tracking-wide">
                            Hello, I am Ikhsan Fadli
                        </motion.h2>

                        <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight lg:leading-snug">
                            <span className="text-gradient">Software Engineer</span> <br className="hidden lg:block" />
                            <span className="lg:hidden"> & </span>
                            <span className="hidden lg:inline">& </span>
                            <span className="text-gradient">Web3 Enthusiast</span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="text-gray-600 dark:text-slate-300 text-base md:text-lg lg:text-lg mb-8 lg:mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
                            Bridging the gap between complex algorithms and financial strategy. I craft secure, scalable solutions for the Fintech and DeFi ecosystem.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center lg:justify-start">
                            <motion.a
                                href="#contact"
                                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(34, 211, 238, 0.4)" }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 bg-cyan-500 text-white dark:text-black font-bold rounded-full flex items-center justify-center gap-2 transition-all shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                            >
                                Let's Collaborate <ArrowRight size={20} />
                            </motion.a>
                            <motion.a
                                href="#"
                                whileHover={{ scale: 1.05, borderColor: "rgba(168, 85, 247, 0.8)", boxShadow: "0 0 20px rgba(168, 85, 247, 0.2)" }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 border border-gray-300 dark:border-white/20 text-gray-700 dark:text-white font-bold rounded-full flex items-center justify-center gap-2 backdrop-blur-sm transition-all hover:bg-gray-100 dark:hover:bg-white/5"
                            >
                                Download CV <Download size={20} />
                            </motion.a>
                        </motion.div>
                    </motion.div>

                    {/* Image Content (Right on Desktop, Bottom on Mobile) */}
                    <motion.div
                        variants={imageVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex justify-center lg:justify-end relative order-2 lg:order-2 w-full lg:w-1/2 lg:max-w-lg"
                    >
                        {/* Floating Icon 2: Chart */}
                        <motion.div
                            variants={floatingIconVariants}
                            animate="animate"
                            transition={{ delay: 1 }}
                            className="absolute top-0 right-10 text-purple-500/30 dark:text-purple-400/20 hidden lg:block z-20"
                        >
                            <TrendingUp size={56} />
                        </motion.div>

                        {/* Floating Icon 3: Blockchain */}
                        <motion.div
                            variants={floatingIconVariants}
                            animate="animate"
                            transition={{ delay: 2 }}
                            className="absolute bottom-10 left-0 text-blue-500/30 dark:text-blue-400/20 hidden lg:block z-20"
                        >
                            <Hexagon size={48} />
                        </motion.div>

                        {/* Hologram Card A: Code Snippet (Top Left) */}
                        <motion.div
                            variants={hologramVariants}
                            animate="animate"
                            custom={4}
                            className="absolute top-10 -left-10 z-30 hidden lg:block"
                        >
                            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-lg transform -rotate-6">
                                <div className="flex gap-2 mb-2">
                                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                </div>
                                <div className="font-mono text-xs text-cyan-300">
                                    <p>const <span className="text-purple-400">trade</span> = true;</p>
                                    <p>if (<span className="text-purple-400">profit</span>) {'{'}</p>
                                    <p className="pl-2">execute();</p>
                                    <p>{'}'}</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Hologram Card B: Mini Chart (Bottom Right) */}
                        <motion.div
                            variants={hologramVariants}
                            animate="animate"
                            custom={5}
                            className="absolute bottom-20 -right-5 z-30 hidden lg:block"
                        >
                            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-xl shadow-lg transform rotate-6">
                                <div className="flex items-center gap-2 mb-1">
                                    <TrendingUp size={16} className="text-green-400" />
                                    <span className="text-xs font-bold text-white">UPTREND</span>
                                </div>
                                <svg width="80" height="40" viewBox="0 0 80 40" className="stroke-green-400 fill-none stroke-2">
                                    <path d="M0 35 Q 20 35, 30 20 T 80 5" />
                                </svg>
                            </div>
                        </motion.div>

                        {/* Hologram Card C: Audited Badge (Top Right) */}
                        <motion.div
                            variants={hologramVariants}
                            animate="animate"
                            custom={6}
                            className="absolute -top-5 right-20 z-30 hidden lg:block"
                        >
                            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full shadow-lg flex items-center gap-2">
                                <ShieldCheck size={14} className="text-cyan-400" />
                                <span className="text-[10px] font-bold text-white tracking-wider">AUDITED</span>
                            </div>
                        </motion.div>


                        <div className="relative w-64 h-64 md:w-[420px] md:h-[420px] max-w-[280px] md:max-w-none mx-auto">
                            {/* Soft Glow Behind Image - Adaptive */}
                            <motion.div
                                animate={{ opacity: [0.4, 0.7, 0.4] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute inset-0 bg-gradient-to-tr from-sky-300/40 to-blue-400/40 dark:from-cyan-500/30 dark:to-purple-600/30 rounded-full blur-[40px] md:blur-[60px] -z-10"
                                style={{ willChange: 'opacity' }}
                            />

                            {/* Main Image */}
                            <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-gray-200 dark:border-white/10 shadow-2xl">
                                <img
                                    src={profileImg}
                                    alt="Ikhsan Fadli"
                                    className="w-full h-full object-cover"
                                />

                                {/* Overlay Gradient for Cinematic Look */}
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-100/50 via-transparent to-transparent dark:from-[#050515] dark:via-transparent dark:to-transparent opacity-60"></div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
