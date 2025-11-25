import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-100 dark:bg-secondary py-8 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-slate-600 dark:text-gray-400 text-sm">
                    &copy; {new Date().getFullYear()} Ikhsan Fadli. All rights reserved.
                </div>

                <div className="flex items-center gap-2 text-slate-600 dark:text-gray-400 text-sm">
                    Made with <Heart size={16} className="text-red-500 fill-red-500" /> using React & Tailwind
                </div>
            </div>
        </footer>
    );
};

export default Footer;
