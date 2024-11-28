import React from 'react';
import HeroSection from '../components/HeroSection';
import ServiceHighlightSection from '../components/ServiceHighlightSection';
import About from '../components/About';
import Team from '../components/Team';
import Pricing from '../components/Pricing';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <div>
      <HeroSection />
      <ServiceHighlightSection />
      <About />
      <Team />
      <Pricing />
      <Newsletter />
    </div>
  );
};

export default Home;