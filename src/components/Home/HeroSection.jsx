// components/HeroSection.jsx (Enhanced UI with Professional SaaS Aesthetic)
import React from 'react';
// Assuming a modern font (like Inter/Poppins) is configured via CSS/Tailwind
const HeroSection = () => {
  // Placeholder image used for visual styling
  const imageUrl = 'data:image/jpeg;base64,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';

  return (
    // Clean background, better padding, and font-sans for typography
    <section className="bg-white py-12 md:py-12 px-4 md:px-8 relative overflow-hidden font-sans">
      
      {/* Abstract background shapes - Softer, more blended colors */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-indigo-50 opacity-30 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-yellow-50 opacity-30 blur-3xl"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* LEFT COLUMN: Text Content (Larger column for focus) */}
        <div className="lg:col-span-6 xl:col-span-7 text-center lg:text-left">
          
          {/* Tagline: Brighter, slightly tighter tracking */}
          <p className="text-indigo-600 font-bold uppercase tracking-widest mb-4 text-xs lg:text-sm">
            The Future of Assessments
          </p>
          
          {/* Main Headline: Cleaner size, powerful statement */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-none mb-6">
            Conduct <span className="text-indigo-600">Secure Online Exams</span> with Ease.
          </h1>
          
          {/* Subtext: Clearer, slightly larger */}
          <p className="text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
            The all-in-one platform for **Coaching, Schools, Universities, and Corporates** to manage, proctor, and grade assessments.
          </p>
          
          {/* Feature List: Using cleaner checkmarks and slightly tighter spacing */}
          <ul className="space-y-3 text-lg text-gray-700 mb-10 max-w-md mx-auto lg:mx-0">
            <li className="flex items-start">
              <span className="text-indigo-600 mr-3 mt-1 text-xl">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              </span>
              Conduct **MCQ, Subjective, Objective** papers with advanced tools.
            </li>
            <li className="flex items-start">
              <span className="text-indigo-600 mr-3 mt-1 text-xl">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              </span>
              Multi-language support for question papers and interface.
            </li>
            <li className="flex items-start">
              <span className="text-indigo-600 mr-3 mt-1 text-xl">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              </span>
              Instant, comprehensive test report generation and analysis.
            </li>
          </ul>
          
          {/* Action Buttons: Consistent button styling (Primary Indigo/Secondary Transparent) */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start items-center relative">
            
            {/* Primary CTA: Matching Header's Indigo style */}
            <button className="bg-indigo-600 text-white py-3 px-8 rounded-full font-bold text-lg hover:bg-indigo-700 transition duration-300 shadow-xl shadow-indigo-600/30 transform hover:scale-[1.02]">
              Start Your Free Trial
            </button>
            
            {/* Secondary CTA: Clean, borderless, subtle */}
            <button className="flex items-center text-indigo-600 font-semibold text-lg hover:text-indigo-800 transition duration-300 group">
              <span className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-50 shadow-inner mr-3 group-hover:bg-indigo-100 transition duration-300">
                {/* Play Icon (cleaner SVG/Icon placeholder) */}
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path></svg>
              </span>
              Request a Live Demo
            </button>
          </div>
          
          {/* Social Proof Badge: Moved to a better context (near the CTA) */}
          <p className="mt-6 text-sm text-gray-500 justify-center lg:justify-start flex items-center">
            <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5-5 2.5V4z"></path></svg>
            Trusted by 50K+ Institutions globally.
          </p>
          
        </div>
        
        {/* RIGHT COLUMN: Image Visual (Smaller column, centered) */}
        <div className="lg:col-span-6 xl:col-span-5 flex justify-center lg:justify-start relative h-[450px] lg:h-[550px]">
          
          {/* Large background circle (Subtle depth) */}
          <div className="absolute w-[450px] h-[450px] lg:w-[500px] lg:h-[500px] rounded-full bg-indigo-100 opacity-70 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="relative w-full max-w-lg h-full z-10 flex items-center justify-center">
            
            {/* Main Image Container: Elevated, cleaner visual */}
            <div className="absolute w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] rounded-3xl bg-white shadow-2xl flex items-center justify-center border border-gray-200 overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500 ease-in-out">
                <img 
                    src={imageUrl} 
                    alt="Modern illustration of online exam software running on multiple devices"
                    // Adjust object-cover to contain to better fit typical illustrations
                    className="object-contain w-full h-full p-4" 
                />
            </div>

            {/* Floating Elements (Visual Interest) - Smaller, more geometric */}
            <div className="absolute top-12 -left-2 w-20 h-20 bg-yellow-400 rounded-lg shadow-xl flex items-center justify-center text-3xl transform -rotate-6">📝</div>
            <div className="absolute bottom-10 -right-2 w-16 h-16 bg-green-400 rounded-full shadow-xl flex items-center justify-center text-2xl transform rotate-12">✅</div>
            <div className="absolute top-0 right-16 w-12 h-12 bg-indigo-400 rounded-lg shadow-md transform -rotate-3"></div>
          </div>
        </div>
      </div>

      {/* Stats Section: Integrated below the hero, cleaner separators */}
      <div className="max-w-7xl mx-auto mt-20 lg:mt-32 pt-8 border-t border-gray-100 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <span className="text-5xl font-extrabold text-indigo-700 tracking-tight">20M+</span>
            <span className="text-gray-500 text-lg mt-1">Exams Conducted</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-5xl font-extrabold text-indigo-700 tracking-tight">50K+</span>
            <span className="text-gray-500 text-lg mt-1">Institutions Trust Us</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-5xl font-extrabold text-indigo-700 tracking-tight">99.9%</span>
            <span className="text-gray-500 text-lg mt-1">Uptime Reliability</span>
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;