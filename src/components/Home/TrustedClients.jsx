// components/TrustedClients.jsx (Enhanced UI with Trust Focus)
import React from 'react';

const clientLogos = [
  'KD Campus', 
  'Career Endeavour', 
  'GATE Academy', 
  'Pinnacle', 
  'Chanakya Academy', 
  'Adhyanan Mantra'
];

const TrustedClients = () => {
  return (
    // Slightly lighter background for subtle separation
    <section className="py-16 md:py-20 bg-gray-50 border-t border-b border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headline: Slightly bolder, better spacing, using Indigo for emphasis */}
        <h2 className="text-center text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 mb-2">
          Trusted Worldwide
        </h2>
        <p className="text-center text-3xl font-extrabold text-gray-800 mb-12">
          Join India's Top Educators & Institutions
        </p>
        
        {/* Logo Grid: Increased spacing, refined visual style */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-12 items-center justify-items-center">
          {clientLogos.map((name, index) => (
            <div key={index} className="flex justify-center w-full">
              {/* Logo Placeholder: Focus on subtle grayscale and clean presentation */}
              <div className="text-2xl font-semibold text-gray-400 opacity-80 hover:opacity-100 transition duration-500 transform hover:scale-105 cursor-pointer">
                {/* [Image of {name} logo]
  <- Use real logo images (SVG preferred) here. 
  When using real images, apply 'filter grayscale' and 'opacity' classes for the same effect. 
*/}
                {name}
              </div>
            </div>
          ))}
        </div>
        
        {/* Separator / Divider line */}
        <div className="w-1/3 h-px bg-gray-200 mx-auto my-12"></div>
        
        {/* Optional: Link to Case Studies (Prominent secondary CTA) */}
        <div className="text-center">
          <a 
            href="/case-studies" 
            className="inline-flex items-center text-lg font-semibold text-indigo-600 hover:text-indigo-700 transition duration-300 group"
          >
            Explore Customer Success Stories 
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default TrustedClients;