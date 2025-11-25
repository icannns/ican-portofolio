import React from 'react';

const BackgroundPattern = () => {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Tech Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            {/* Financial Trend Lines (Abstract) */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.03] dark:opacity-[0.05] text-accent" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,500 Q200,400 400,600 T800,300 T1200,500 T1600,200" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M0,800 Q300,700 600,900 T1200,600 T1800,800" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M-100,300 Q100,200 300,400 T700,100 T1100,300" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>

            {/* Subtle Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/50 via-transparent to-white/50 dark:from-[#0f172a]/80 dark:via-transparent dark:to-[#0f172a]/80"></div>
        </div>
    );
};

export default BackgroundPattern;
