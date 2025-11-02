import React, { useEffect, useState } from 'react';
import { Download, Mail, Linkedin, Github, Phone } from 'lucide-react';
import profilePic from '../assets/myImage.jpeg';
import Works from './Works';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Home({ darkMode }) {
  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 120,
      easing: 'ease-in-out',
      anchorPlacement: 'top-bottom'
    });
    
    // Refresh AOS on window resize for better responsiveness
    window.addEventListener('resize', () => {
      AOS.refresh();
    });
    
    return () => {
      window.removeEventListener('resize', () => {
        AOS.refresh();
      });
    };
  }, []);

  // State to track scroll position
  const [scrollPosition, setScrollPosition] = useState(0);
  
  // Track scroll position for parallax and scroll-triggered effects
  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY;
      setScrollPosition(position);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      className={`${darkMode ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'} min-h-screen transition-colors duration-300`}
      style={{ 
        backgroundPosition: `0px ${scrollPosition * 0.05}px`,
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="px-4 lg:px-6 py-8 max-w-7xl mx-auto w-full">
        {/* Floating elements that respond to scroll */}
        <div 
          className="absolute left-0 top-0 w-full h-full overflow-hidden pointer-events-none"
          style={{ zIndex: 0 }}
        >
          <div 
            className={`${darkMode ? 'bg-orange-500/10' : 'bg-orange-500/5'} w-64 h-64 rounded-full absolute`}
            style={{ 
              top: '10%', 
              left: '5%', 
              transform: `translate(${scrollPosition * 0.03}px, ${scrollPosition * 0.02}px)`,
              filter: 'blur(40px)',
              transition: 'transform 0.1s ease-out'
            }}
          ></div>
          <div 
            className={`${darkMode ? 'bg-blue-500/10' : 'bg-blue-500/5'} w-96 h-96 rounded-full absolute`}
            style={{ 
              top: '40%', 
              right: '10%', 
              transform: `translate(${scrollPosition * -0.04}px, ${scrollPosition * 0.03}px)`,
              filter: 'blur(60px)',
              transition: 'transform 0.1s ease-out'
            }}
          ></div>
          <div 
            className={`${darkMode ? 'bg-purple-500/10' : 'bg-purple-500/5'} w-80 h-80 rounded-full absolute`}
            style={{ 
              bottom: '20%', 
              left: '25%', 
              transform: `translate(${scrollPosition * 0.02}px, ${scrollPosition * -0.03}px)`,
              filter: 'blur(50px)',
              transition: 'transform 0.1s ease-out'
            }}
          ></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
          {/* Profile Section */}
          <div
            className={`${darkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'} rounded-lg p-8 flex flex-col items-center transition-colors duration-300 w-full`}
            data-aos="fade-right"
            data-aos-delay="100"
            data-aos-duration="1200"
            data-aos-anchor-placement="center-bottom"
            style={{ 
              transform: `translateY(${scrollPosition * 0.02}px)`,
              opacity: Math.max(0.7, 1 - (scrollPosition * 0.001))
            }}
          >
            <div 
              className="relative w-64 h-64" 
              data-aos="flip-left" 
              data-aos-delay="300"
              data-aos-duration="1500"
              style={{ 
                transform: `rotate(${scrollPosition * 0.01}deg) scale(${1 + scrollPosition * 0.0005})`,
                transition: 'transform 0.2s ease-out'
              }}
            >
              <div className="absolute inset-0 bg-orange-500 rounded-full"></div>
              <img
                src={profilePic}
                alt="Jeewantha Sandeepa"
                className="absolute inset-0 w-full h-full object-cover rounded-full"
                style={{
                  filter: `brightness(${1 + scrollPosition * 0.0005})`,
                  transition: 'filter 0.3s ease'
                }}
              />
            </div>
            <h2 
              className="text-3xl font-bold mt-6" 
              data-aos="fade-up"
              data-aos-delay="500"
            >
              Jeewantha Sandeepa
            </h2>
            <p
              className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-center mt-2`}
              data-aos="fade-up"
              data-aos-delay="600"
            >
              I am a Software Developer based in Colombo.
            </p>

            <div 
              className="flex space-x-4 mt-6" 
              data-aos="zoom-in"
              data-aos-delay="700"
            >
              <a href="mailto:hajsandeepa@gmail.com" className={`p-2 rounded-full ${darkMode ? 'hover:bg-zinc-800' : 'hover:bg-gray-100'} transition-all duration-300`} title="Email me">
                <Mail size={20} />
              </a>
              <a href="https://wa.me/94740246010" target="_blank" rel="noopener noreferrer" className={`p-2 rounded-full ${darkMode ? 'hover:bg-zinc-800' : 'hover:bg-gray-100'} transition-all duration-300`} title="WhatsApp">
                <Phone size={20} />
              </a>
              <a href="https://www.linkedin.com/in/jeewantha-sandeepa-4b63342a3" target="_blank" rel="noopener noreferrer" className={`p-2 rounded-full ${darkMode ? 'hover:bg-zinc-800' : 'hover:bg-gray-100'} transition-all duration-300`} title="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/jeewantha007" target="_blank" rel="noopener noreferrer" className={`p-2 rounded-full ${darkMode ? 'hover:bg-zinc-800' : 'hover:bg-gray-100'} transition-all duration-300`} title="GitHub">
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Intro Section */}
          <div
            className={`${darkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'} rounded-lg p-8 col-span-1 lg:col-span-2 transition-colors duration-300 w-full`}
            data-aos="fade-left"
            data-aos-delay="200"
            data-aos-duration="1200"
            data-aos-anchor-placement="center-bottom"
            style={{ 
              transform: `translateY(${scrollPosition * -0.015}px)`,
              opacity: Math.max(0.8, 1 - (scrollPosition * 0.0008))
            }}
          >
            <p 
              className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`} 
              data-aos="fade-down"
              data-aos-delay="400"
            >
              Hello There!
            </p>
            <h1 
              className="text-4xl font-bold mt-4 leading-tight" 
              data-aos="fade-up"
              data-aos-delay="500"
              data-aos-anchor-placement="top-bottom"
              style={{ 
                transform: `translateX(${Math.min(0, (scrollPosition - 50) * -0.1)}px)`,
                transition: 'transform 0.3s ease-out'
              }}
            >
              I'm Jeewantha Sandeepa, a software developer passionate about building clean and user-friendly apps.
            </h1>
            <div 
              className="flex items-center mt-8" 
              data-aos="fade-right"
              data-aos-delay="600"
            >
              <div 
                className="w-3 h-3 bg-green-500 rounded-full mr-2"
                data-aos="zoom-in"
                data-aos-delay="700"
              ></div>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Available for Freelancing</p>
            </div>
            <div 
              className="flex items-center space-x-4 mt-6" 
              data-aos="zoom-in-up"
              data-aos-delay="800"
              data-aos-anchor-placement="top-bottom"
              style={{
                transform: `translateY(${Math.min(0, (scrollPosition - 200) * -0.05)}px) scale(${1 + Math.min(0.1, Math.max(0, (scrollPosition - 250) * 0.0005))})`,
                transition: 'transform 0.3s ease-out'
              }}
            >
              <a
                href="Jeewantha Sandeepa Resume.pdf"
                download="Jeewantha Sandeepa Resume.pdf"
                className="bg-orange-500 text-white px-6 py-3 rounded-lg flex items-center hover:bg-orange-600 transition duration-300 hover:translate-y-1"
                data-aos="flip-up"
                data-aos-delay="900"
                style={{
                  boxShadow: `0 ${5 + scrollPosition * 0.01}px ${10 + scrollPosition * 0.03}px rgba(0,0,0,0.1)`,
                  transition: 'box-shadow 0.3s ease'
                }}
              >
                Download CV <Download size={18} className="ml-2" />
              </a>

  <button
  onClick={() => window.open('https://cv.jeewantha.me', '_blank')}
  className={`cursor-pointer ${
    darkMode
      ? 'bg-transparent border border-white text-white hover:bg-orange-500 hover:text-white'
      : 'bg-white border border-gray-300 text-gray-900 hover:bg-orange-500 hover:text-white'
  } px-6 py-3 rounded-lg transition duration-300 hover:translate-y-1`}
  data-aos="flip-up"
  data-aos-delay="1000"
  style={{
    boxShadow: '0 3px 8px rgba(0,0,0,0.08)', // static shadow, no scroll
    transition: 'box-shadow 0.3s ease',
  }}
>
  View CV
</button>



            </div>
          </div>
        </div>

        {/* Works Section */}
        <div 
          data-aos="fade-up"
          data-aos-delay="300"
          data-aos-offset="200"
          data-aos-duration="1000"
          data-aos-easing="ease-in-out"
          className="scroll-reveal-section"
          style={{
            position: 'relative',
            zIndex: 1,
            transform: `translateY(${Math.min(0, (scrollPosition - 400) * 0.05)}px)`,
            opacity: Math.min(1, Math.max(0.2, (scrollPosition - 200) * 0.002))
          }}
        >
          <Works darkMode={darkMode} />
        </div>
      </div>
    </div>
  );
}