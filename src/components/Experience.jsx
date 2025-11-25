import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
    const experiences = [
        {
            title: "Mobile Developer, Business Analyst & Researcher",
            company: "Ko+Lab Telkom University",
            period: "Jul 2024 - Jul 2025",
            desc: "A comprehensive role involving full-stack mobile development, business process analysis, and academic research.",
            roles: [
                {
                    role: "Mobile Developer",
                    details: "Built responsive UIs with Flutter/Dart and integrated with Laravel/PHP backend services. Gained exposure to agile development.",
                    skills: "API Development, Flutter, Laravel"
                },
                {
                    role: "Business Analyst",
                    details: "Analyzed data, optimized business processes, and provided insights for strategic decisions. Collaborated with stakeholders.",
                    skills: "Business Process Improvement, Stakeholder Management"
                },
                {
                    role: "Junior Researcher",
                    details: "Conducted research and analysis in the field of technology and information systems.",
                    skills: "Research, Data Analysis, Academic Writing"
                }
            ]
        },
        {
            title: "Active Trader & Investor",
            company: "Self-Employed",
            period: "2023 - Present",
            desc: "Managing personal portfolio across Crypto, Forex, and Capital Markets. Applying technical analysis and risk management strategies."
        }
    ];

    return (
        <section id="experience" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Experience & Journey</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="relative pl-8 pb-16 last:pb-0 border-l border-gray-300 dark:border-white/10 last:border-l-0"
                        >
                            <div className="absolute left-[-6px] top-0 w-3 h-3 bg-cyan-500 dark:bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.8)]"></div>

                            <motion.div
                                whileHover={{ y: -5 }}
                                className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-[0_0_30px_rgba(0,0,0,0.3)] md:hover:border-cyan-400/50 md:hover:shadow-lg dark:md:hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] transition-all duration-300 p-8 rounded-3xl ml-6"
                            >
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{exp.title}</h3>
                                        <p className="text-cyan-600 dark:text-cyan-400 font-medium flex items-center gap-2">
                                            <Briefcase size={18} /> {exp.company}
                                        </p>
                                    </div>
                                    <span className="text-gray-500 dark:text-slate-400 text-sm flex items-center gap-2 mt-4 sm:mt-0 bg-gray-100 dark:bg-white/5 px-4 py-2 rounded-full border border-gray-200 dark:border-white/10 font-mono">
                                        <Calendar size={14} /> {exp.period}
                                    </span>
                                </div>
                                <p className="text-gray-600 dark:text-slate-300 leading-relaxed mb-6 text-lg font-light">
                                    {exp.desc}
                                </p>

                                {/* Sub-roles if any */}
                                {exp.roles && (
                                    <div className="space-y-4 mt-6 border-t border-gray-200 dark:border-white/10 pt-6">
                                        {exp.roles.map((role, idx) => (
                                            <motion.div
                                                key={idx}
                                                whileHover={{ backgroundColor: "rgba(0, 0, 0, 0.02)" }}
                                                className="p-4 rounded-xl transition-colors border border-transparent hover:border-gray-200 dark:hover:border-white/10"
                                            >
                                                <h4 className="font-bold text-gray-800 dark:text-white text-lg">{role.role}</h4>
                                                <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">{role.details}</p>
                                                <p className="text-xs text-cyan-600 dark:text-cyan-400 mt-2 font-medium font-mono">Skills: {role.skills}</p>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
