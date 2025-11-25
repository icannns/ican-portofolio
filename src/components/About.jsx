import React from 'react';
import { motion } from 'framer-motion';
import { Code, TrendingUp, Globe } from 'lucide-react';

const About = () => {
    const cards = [
        {
            icon: <Code size={32} className="text-cyan-500 dark:text-cyan-400" />,
            title: "Mobile & Web Dev",
            desc: "Proficient in Java, Python, Golang, PHP, Laravel, Flutter, and React."
        },
        {
            icon: <TrendingUp size={32} className="text-purple-500 dark:text-purple-400" />,
            title: "Financial Markets",
            desc: "Active trader/investor in Crypto, Forex, and Capital Markets. Strong analytical skills."
        },
        {
            icon: <Globe size={32} className="text-pink-500 dark:text-pink-400" />,
            title: "Adaptable & Open",
            desc: "Ready for internships, freelance, or entry-level roles. Eager to explore new tech."
        }
    ];

    return (
        <section id="about" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="text-center mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">About Me</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>

                    <div className="max-w-4xl mx-auto text-left text-gray-600 dark:text-slate-300 leading-relaxed space-y-6 mt-12 text-lg font-light">
                        <p>
                            I am an Information Systems student at Telkom University with a strong passion for Software Engineering and the dynamics of Financial Markets.
                        </p>
                        <p>
                            My core expertise lies in Mobile and Web Development. I am proficient in programming languages such as Java, Python, Golang, and PHP, along with modern frameworks including Laravel, Flutter, and React. I enjoy building functional applications and am always eager to explore new technologies.
                        </p>
                        <p>
                            Beyond coding, I am an active trader and investor across various asset classes, including Cryptocurrency, Forex, and Capital Markets. My experience in analyzing market trends has sharpened my analytical thinking, risk management, and strategic decision-making skills.
                        </p>
                        <p>
                            I am a highly adaptable individual and open to a wide range of professional opportunities, whether it is an internship, freelance project, or entry-level role. I am ready to contribute my skills, work ethic, and dedication to any team in any capacity. Always eager to explore new technologies, with a growing passion for Blockchain development and Smart Contracts.
                        </p>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true, margin: "-50px" }}
                            whileHover={{ y: -5 }}
                            className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-[0_0_30px_rgba(0,0,0,0.3)] hover:border-cyan-400/50 hover:shadow-lg dark:hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] transition-all duration-300 p-10 rounded-3xl group"
                        >
                            <div className="mb-8 p-4 bg-gray-100 dark:bg-white/5 rounded-2xl w-fit group-hover:bg-white/20 dark:group-hover:bg-white/10 transition-colors border border-gray-200 dark:border-white/5">
                                {card.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{card.title}</h3>
                            <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
                                {card.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
