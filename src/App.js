import logo from './logo.svg';
import './App.css';
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection'
import ServiceHighlightSection from './components/ServiceHighlightSection'
import About from './components/About';

import Footer from './components/Footer';


function App() {
  return (
    <div className="App">
      <Header />
      <HeroSection />
      <ServiceHighlightSection />
      <About />

      <Footer />
      
      
    </div>
  );
}


export default App;
