import logo from './logo.svg';
import './App.css';
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection'
import ServiceHighlightSection from './components/ServiceHighlightSection'
import About from './components/About';
import Team from './components/Team';
import Pricing from './components/Pricing';
import Testimonial from './components/Testimonial';
import Newsletter from './components/Newsletter';


import Footer from './components/Footer';


function App() {
  return (
    <div className="App">
      <Header />
      <HeroSection />
      <ServiceHighlightSection />
      <About />
      <Team />
      <Pricing />
      <Testimonial />
      <Newsletter />


      <Footer />
    </div>
  );
}


export default App;
