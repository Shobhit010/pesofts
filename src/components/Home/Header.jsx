// components/Header.jsx
import React from 'react';
// 💡 Import Link for client-side routing
import { Link } from 'react-router-dom'; 

const Header = () => {
  return (
    // ... (rest of your component)
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm font-sans">
      
      {/* Top Bar - Contact Info */}
      <div className="hidden md:flex justify-end bg-gray-50 py-1 px-8 text-xs text-gray-500 max-w-7xl mx-auto">
        {/* ... (contact info) */}
        <span className="mr-6 flex items-center">
          <span className="w-1 h-1 bg-indigo-500 rounded-full mr-2"></span>
          Call Us: +91-8540289135
        </span>
        <span className="flex items-center">
          <span className="w-1 h-1 bg-indigo-500 rounded-full mr-2"></span>
          Pessworld@gmail.com
        </span>
      </div>
      
      {/* Main Navigation */}
      <nav className="flex items-center justify-between p-4 md:py-5 md:px-8 max-w-7xl mx-auto">
        
        {/* Logo - UPDATED: Wrap in <Link to="/product"> */}
        {/* We are using the /product link, as requested, when the user clicks the Header/Logo */}
        <Link to="/product" className="text-3xl font-extrabold tracking-tight text-indigo-700 cursor-pointer">
          Pesofts<span className="text-sm text-indigo-500">.io</span>
        </Link>

        {/* Nav Links (Desktop) - Replace <a> with <Link> for internal links */}
        <ul className="hidden md:flex space-x-10 text-gray-600 font-medium text-base">
          <li><Link to="/" className="hover:text-indigo-700 transition duration-300 relative group">Home<span className="absolute left-0 bottom-0 w-full h-0.5 bg-indigo-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span></Link></li>
          
          {/* 💡 This is the main product link */}
          <li><Link to="/product" className="hover:text-indigo-700 transition duration-300 relative group">Product<span className="absolute left-0 bottom-0 w-full h-0.5 bg-indigo-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span></Link></li>
          
          <li><Link to="/pricing" className="hover:text-indigo-700 transition duration-300 relative group">Pricing<span className="absolute left-0 bottom-0 w-full h-0.5 bg-indigo-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span></Link></li>
          <li><Link to="/exams" className="hover:text-indigo-700 transition duration-300 relative group">Exams<span className="absolute left-0 bottom-0 w-full h-0.5 bg-indigo-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span></Link></li>
          <li><Link to="/about" className="hover:text-indigo-700 transition duration-300 relative group">About<span className="absolute left-0 bottom-0 w-full h-0.5 bg-indigo-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span></Link></li>
          <li><Link to="/contact" className="hover:text-indigo-700 transition duration-300 relative group">Contact<span className="absolute left-0 bottom-0 w-full h-0.5 bg-indigo-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span></Link></li>
        </ul>
        
        {/* CTA Button and Mobile Menu */}
        <div className="flex items-center">
          <button className="bg-indigo-600 text-white py-2 px-6 rounded-full font-semibold text-sm hover:bg-indigo-700 transition duration-300 shadow-md hover:shadow-lg hover:shadow-indigo-500/50">
            Try Free Demo
          </button>
          
          {/* Mobile Menu Icon */}
          <button className="md:hidden ml-4 p-2 text-gray-700 rounded-lg hover:bg-gray-100 transition duration-150">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;