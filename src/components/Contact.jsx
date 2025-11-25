import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, ArrowRight } from 'lucide-react';

const Contact = () => {
    const contacts = [
        {
            icon: <Mail size={32} />,
            title: "Email Me",
            subtitle: "ikhsanfn2nd@gmail.com",
            action: "mailto:ikhsanfn2nd@gmail.com",
            color: "text-red-500 dark:text-red-400",
            hover: "hover:border-red-500/50 hover:shadow-[0_0_30px_rgba(248,113,113,0.2)]"
        },
        {
            icon: <Linkedin size={32} />,
            title: "Let's Connect",
            subtitle: "Ikhsan Fadli",
            action: "https://linkedin.com/in/ikhsan-fadli-a6aa77175",
            color: "text-blue-500 dark:text-blue-400",
            hover: "hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(96,165,250,0.2)]"
        },
        {
            icon: <Github size={32} />,
            title: "Check My Code",
            subtitle: "@icannns",
            action: "https://github.com/icannns",
            color: "text-gray-800 dark:text-white",
            hover: "hover:border-gray-500/50 hover:shadow-[0_0_30px_rgba(100,100,100,0.2)]"
        }
    ];

    return (
        <section id="contact" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Let's Collaborate</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
                    <p className="mt-8 text-gray-600 dark:text-slate-300 max-w-2xl mx-auto text-lg font-light">
                        Interested in working together? I'm currently open for freelance projects and job opportunities. Feel free to reach out directly!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {contacts.map((contact, index) => (
                        <motion.a
                            key={index}
                            href={contact.action}
                            target={contact.title === "Email Me" ? "_self" : "_blank"}
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            viewport={{ once: true }}
                            className={`bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-[0_0_30px_rgba(0,0,0,0.3)] hover:border-cyan-400/30 hover:shadow-lg dark:hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] transition-all duration-300 p-10 rounded-3xl flex flex-col items-center text-center cursor-pointer group ${contact.hover}`}
                        >
                            <div className={`mb-6 p-4 bg-gray-100 dark:bg-white/5 rounded-full border border-gray-200 dark:border-white/10 group-hover:bg-white/20 dark:group-hover:bg-white/10 transition-colors ${contact.color}`}>
                                {contact.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{contact.title}</h3>
                            <p className="text-gray-500 dark:text-slate-400 mb-8 font-mono">{contact.subtitle}</p>

                            <div className="mt-auto flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-white opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                Connect Now <ArrowRight size={16} />
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Contact;
