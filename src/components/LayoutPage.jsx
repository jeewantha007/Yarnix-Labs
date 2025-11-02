import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CTASection from './CTASection';

import Home from '../Pages/Home';
import About from '../Pages/About';
import Service from '../Pages/Service';
import Works from '../Pages/Works';
import Contact from '../Pages/Contact';

export default function LayoutPage() {
  const [darkMode, setDarkMode] = useState(true);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`${darkMode ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'} min-h-screen transition-colors duration-300`}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <div className="px-4 lg:px-6 py-8 max-w-7xl mx-auto w-full">
        <Routes>
          <Route path="/" element={<Home darkMode={darkMode} />} />
          <Route path="/about" element={<About darkMode={darkMode} />} />
          {/* <Route path="/service" element={<Service darkMode={darkMode} />} /> */}
          <Route path="/works" element={<Works darkMode={darkMode} />} />
          <Route path="/contact" element={<Contact darkMode={darkMode} />} />
        </Routes>
      </div>

      <CTASection darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </div>
  );
}
