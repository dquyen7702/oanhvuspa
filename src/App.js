import { Routes, Route } from 'react-router-dom';
import './App.css';
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import GioiThieu from './pages/GioiThieu'


function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/GioiThieu" element={<GioiThieu />} />

      </Routes>
      <Footer />
      
      
    </div>
  );
}


export default App;
