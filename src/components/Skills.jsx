import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
    const skills = [
        { category: "Languages", items: ["Java", "Python", "Golang", "PHP", "JavaScript", "SQL"] },
        { category: "Frameworks", items: ["Laravel", "Flutter", "React", "Node.js", "Tailwind CSS"] },
        { category: "Tools & Others", items: ["Git", "VS Code", "Android Studio", "Solidity", "Web3.js", "Smart Contracts"] },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <section id="skills" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Technical Skills</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {skills.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-[0_0_30px_rgba(0,0,0,0.3)] md:hover:border-cyan-400/50 md:hover:shadow-lg dark:md:hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] transition-all duration-300 p-8 rounded-3xl group"
                        >
                            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-purple-600 dark:from-cyan-400 dark:to-purple-500 mb-8 text-center group-hover:scale-105 transition-transform">{skillGroup.category}</h3>
                            <div className="flex flex-wrap justify-center gap-3">
                                {skillGroup.items.map((item, idx) => (
                                    <span
                                        key={idx}
                                        className="px-4 py-2 bg-gray-100 dark:bg-white/5 rounded-xl text-gray-700 dark:text-slate-300 text-sm font-medium border border-gray-200 dark:border-white/10 md:hover:border-cyan-400/50 md:hover:text-cyan-600 dark:md:hover:text-cyan-400 md:hover:bg-cyan-50 dark:md:hover:bg-cyan-400/10 transition-all cursor-default font-mono"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
