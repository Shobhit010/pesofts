import React from 'react';

// Footer link data structure (CONTENT UNCHANGED)
const footerLinks = [
    {
        title: "PRODUCTS",
        links: ['Online Exam Software', 'Online Teaching App', 'Online Exam App', 'Assessment Software', 'Offline Software', 'Recording Software', 'Quiz Maker Software', 'Software Demo', 'Software USA']
    },
    {
        title: "KEEP IN TOUCH",
        links: ['Home', 'About', 'Pricing', 'Contact', 'FAQ', 'Career']
    },
    {
        title: "CITIES WE SERVE",
        links: ['Delhi', 'Ahmedabad', 'Hyderabad', 'Indore', 'Jaipur', 'Kota', 'Lucknow', 'Patna', 'Add Your City']
    },
    {
        title: "EXAM COVERAGE",
        links: ['JEE Exam', 'RRB JE Exam', 'IBPS Exams', 'SSC JE Exams', 'RRB NTPC', 'CSIR NET', 'SSC CGL Exam', 'Conduct Other Exams']
    },
    {
        title: "IMPORTANT LINKS",
        links: ['Case Study', 'Client Portfolio', 'Blog', 'Sitemap', 'RSS Feed']
    },
];

// SVG Icons for Social Media (Lucide or similar minimalist style)
const SocialIcon = ({ href, label, pathD }) => (
    <a 
        href={href} 
        aria-label={label} 
        target="_blank"
        rel="noopener noreferrer"
        className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:text-indigo-400 hover:bg-indigo-900 transition duration-300"
    >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d={pathD} />
        </svg>
    </a>
);


const Footer = () => {
    return (
        // Deep indigo background for a premium feel
        <footer className="bg-gray-900 text-white pt-16 font-sans">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                
                {/* Logo and Contact Info Row */}
                <div className="flex flex-col md:flex-row justify-between items-start pb-10 border-b border-gray-800 mb-10">
                    
                    {/* Brand Info */}
                    <div className="mb-8 md:mb-0">
                        <div className="text-3xl font-extrabold tracking-tight text-indigo-500 cursor-pointer mb-3">
                            Pesofts<span className="text-sm text-indigo-400">.io</span>
                        </div>
                        <p className="text-gray-400 max-w-xs text-sm">
                            The best online examination system for secure, scalable, and customizable assessments.
                        </p>
                    </div>

                    {/* Quick Contact & Demo CTA (Optional, can be removed if not needed in footer) */}
                    <div className="text-right">
                        <p className="text-xl font-bold text-white mb-2">Ready to Transform Your Exams?</p>
                        <a href="/demo" className="inline-flex items-center bg-yellow-500 text-gray-900 py-2.5 px-6 rounded-full font-bold text-base hover:bg-yellow-400 transition duration-300 shadow-md shadow-yellow-500/30">
                            Try Free Demo &rarr;
                        </a>
                    </div>
                </div>

                {/* Main Link Columns */}
                <div className="grid grid-cols-2 gap-8 pb-12 sm:grid-cols-3 lg:grid-cols-5 border-b border-gray-800">
                    
                    {footerLinks.map((column, index) => (
                        <div key={index} className="space-y-4">
                            {/* Title: Clean, bold, white text */}
                            <h4 className="text-sm font-extrabold text-white uppercase tracking-widest mb-4">
                                {column.title}
                            </h4>
                            <ul className="space-y-3 text-sm text-gray-400">
                                {column.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <a href={`#${link.toLowerCase().replace(/\s/g, '-')}`} className="hover:text-indigo-400 transition duration-300">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Section: Copyright, Social Media, and Legal */}
                <div className="flex flex-col md:flex-row justify-between items-center py-6">
                    
                    {/* Copyright */}
                    <p className="text-sm text-gray-500 order-2 md:order-1 mt-4 md:mt-0">
                        © {new Date().getFullYear()} <b>PESOFTS</b>. All rights reserved. 
                    </p>

                    {/* Social Media Icons */}
                    <div className="flex space-x-3 order-1 md:order-2">
                        {/* Example Social Icons using SVG Path Data */}
                        <SocialIcon href="#" label="Facebook" pathD="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                        <SocialIcon href="#" label="Twitter" pathD="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c1.7 1.2 3.8 2 6 2 7 0 12-5 12-12v-.5c.7-.6 1.4-1.2 1.9-2z" />
                        <SocialIcon href="#" label="LinkedIn" pathD="M16 8a6 6 0 00-6 6v7h-4v-7a6 6 0 016-6 6 6 0 016 6v7h-4v-7a2 2 0 00-2-2zM5 21h-4V8h4v13zM3 3h.01" />
                        <SocialIcon href="#" label="YouTube" pathD="M21.5 8.35A2.78 2.78 0 0019.22 6.1c-1.74-.5-8.72-.5-8.72-.5S2.78 5.6 1.05 6.1A2.78 2.78 0 000 8.35v7.3c0 1.03.77 1.79 1.93 1.95 1.74.5 8.72.5 8.72.5s6.98 0 8.72-.5a2.78 2.78 0 002.28-2.25v-7.3zM10 14.5v-5l5 2.5z" />
                    </div>

                    {/* Legal Links (Placed neatly to the side) */}
                    <div className="text-sm text-gray-500 order-3 md:order-3 space-x-4">
                        <a href="/privacy" className="hover:text-indigo-400 transition duration-300">Privacy Policy</a>
                        <a href="/terms" className="hover:text-indigo-400 transition duration-300">Terms of Use</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;