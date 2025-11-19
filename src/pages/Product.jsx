// pages/Product.jsx
import React from 'react';
// Optional: If you want these cards to navigate, import Link from 'react-router-dom'
// import { Link } from 'react-router-dom'; 

// ✨ UX/UI Improvement: Mapping product names to relevant icons for better scannability
// Using Tailwind's recommended heroicons names for concept, though you'd need to install/import them
// For this example, we'll just use a generic icon placeholder for simplicity, 
// but in a real app, you'd import actual components (e.g., import { BookOpenIcon, DesktopComputerIcon } from '@heroicons/react/24/outline')
const getIconClass = (productName) => {
  if (productName.includes('TEACHING')) return 'fa-book-open';
  if (productName.includes('EXAM') || productName.includes('ASSESSMENT') || productName.includes('TEST') || productName.includes('QUIZ')) return 'fa-clipboard-check';
  if (productName.includes('PROCTORING') || productName.includes('RECORDING')) return 'fa-video';
  return 'fa-desktop'; // Default
};

// We will use Font Awesome classes for conceptual icons in the JSX, 
// assuming a standard Font Awesome setup is available in the project.

const Product = () => {
  const products = [
    { name: 'Online Teaching App', path: '/product/online-teaching-app' },
    { name: 'Online Exam App', path: '/product/online-exam-app' },
    { name: 'Online Proctoring Software System', path: '/product/online-proctoring-software-system' },
    { name: 'Online Assessment Software', path: '/product/online-assessment-software' },
    { name: 'Quiz Maker & Creator Software', path: '/product/quiz-maker-software' }, // ✨ Simplified name
    { name: 'Computer-Based Test Software', path: '/product/computer-based-test-software' },
    { name: 'Online Classroom Recording Software', path: '/product/online-classroom-recording-software' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8"> 
      <div className="max-w-7xl mx-auto">
        
        {/* ✨ UX/UI Improvement: Subtitle for context, slightly more inviting color/style */}
        <h1 className="text-center text-5xl font-extrabold text-gray-900 mb-4">
          Solutions for Educational Excellence
        </h1>
        <p className="text-center text-xl text-indigo-600 mb-12 max-w-3xl mx-auto">
            Discover the right digital tool to power your teaching and assessment needs.
        </p>

        {/* --- */}

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"> 
          {products.map((product, index) => (
            // 💡 If using React Router, replace div with <Link to={product.path}>
            <div 
              key={index} 
              className="
                bg-white 
                rounded-2xl 
                shadow-lg 
                border-t-4 border-indigo-500 
                hover:shadow-2xl 
                transition-all duration-500 
                transform hover:scale-[1.03] 
                focus-within:ring-4 focus-within:ring-indigo-300 
                cursor-pointer p-8 flex flex-col items-start text-left h-full
              "
              onClick={() => console.log(`Navigating to: ${product.name} at ${product.path}`)}
              // ✨ Accessibility: Ensure card itself can be focusable if it's acting like a link
              tabIndex={0} 
              role="link"
              aria-label={`Explore ${product.name}`}
            >
              
              {/* ✨ UX/UI Improvement: Icon for visual cue */}
              <div className={`
                  text-indigo-600 text-4xl 
                  mb-4 p-3 
                  bg-indigo-50 rounded-full 
                  border border-indigo-200
                `}>
                {/* Placeholder for a real icon library (like Font Awesome or Heroicons) */}
                <i className={`fas ${getIconClass(product.name.toUpperCase())}`}></i>
              </div>

              {/* ✨ UX/UI Improvement: Cleaner typography, left-aligned, use of padding */}
              <h2 className="text-xl font-semibold text-gray-800 leading-normal mb-1">
                {product.name}
              </h2>
              <p className="text-sm text-indigo-500 font-medium tracking-wide">
                View Details &rarr; 
              </p>
              
              {/* Optional: Add a small description or icon here */}
              {/* <p className="mt-2 text-gray-600 text-sm">Learn more about this solution.</p> */}
            </div>
          ))}
        </div>

        {/* --- */}

        {/* Placeholder for more content if needed */}
        <div className="mt-20 text-center text-gray-600">
          <p className="text-lg">Can't find what you're looking for? <a href="/contact" className="text-indigo-600 font-semibold hover:text-indigo-800 transition">Contact our team</a> for custom solutions.</p>
        </div>
      </div>
    </div>
  );
};

export default Product;