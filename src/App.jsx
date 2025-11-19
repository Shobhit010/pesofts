// App.jsx (RECOMMENDED with React Router DOM)
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Home/Header'; // Ensure path is correct
import Home from './pages/Home';
import Product from './pages/Product'; // Assuming you created this from the previous answer

const App = () => {
  return (
    <BrowserRouter>
      {/* Header is outside of Routes so it appears on all pages */}
      <Header /> 
      
      <main>
        <Routes>
          {/* Define all your routes here */}
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/pricing" element={<div>Pricing Page</div>} />
          {/* Add a 404 handler or other routes */}
          <Route path="*" element={
            <div className="p-10 text-center text-red-500">
              404 Page Not Found
            </div>
          } />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;