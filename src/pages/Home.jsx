// pages/Home.jsx
import React from 'react';
import Header from '../components/Home/Header';
import HeroSection from '../components/Home/HeroSection';
import TrustedClients from '../components/Home/TrustedClients';
import CoreFeatures from '../components/Home/CoreFeatures';
import ComparisonSection from '../components/Home/ComparsionSection';
import PartnersAndReviews from '../components/Home/PartnerAndReviews';
import ProductDeepDive from '../components/Home/ProductDeepDive';
import FAQSection from '../components/Home/FAQ';
import Footer from '../components/Home/Footer';
// Import other potential components like TrustedClients, Features, etc.

export const Home = () => {
  return (
    <div className="home-page">
      <main>
        <HeroSection />
        <TrustedClients />
        <CoreFeatures />
        <ComparisonSection />
        <PartnersAndReviews />
        <ProductDeepDive />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;