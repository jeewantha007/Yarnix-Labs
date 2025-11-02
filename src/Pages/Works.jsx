import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import portfolioImg from '../assets/portfolio.png'; 
import blogApp from '../assets/blogApp.png'; 
import e_cart from '../assets/e_cart.png'; 
import placeD from '../assets/placeD.JPG';
import ipower from '../assets/ipower.png';
import waste from '../assets/waste.png';  

const Works = ({ darkMode }) => {
  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 100,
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

  const projects = [
    {
      title: 'IoT Meter Reading System for Utility Management',
      image: ipower,
      link: 'https://github.com/yourusername/iot-meter-reading', // example link
      description:
        'Developed an integrated IoT Automatic Meter Reading (AMR) system for existing utility meters, featuring a user-friendly web application. The system uses OCR technology to capture and interpret meter data, enabling users to monitor electricity consumption and bills. It includes an ESP32-CAM for capturing data, a Wi-Fi module for transmission, and a central Node.js server with MySQL for processing and storage.',
      technologies: 'React, Node.js with Express.js, MySQL, C++, Arduino, ESP32-CAM',
      contribution: 'Project Development and Implementation',
    },
    {
      title: 'e_cart: E-commerce Website & Mobile App',
      image: e_cart,
      link: 'https://github.com/yourusername/e_cart-ecommerce',
      description:
        'Developed a comprehensive e-commerce platform featuring a React frontend and Express.js backend with MySQL database. Built a React Native mobile app to enable shopping on mobile devices. Created an admin panel to add, update, and manage products, categories, and orders, providing full control over the platforms content and sales. The system includes user authentication, product browsing, shopping cart, and order processing functionalities.',
      technologies: 'React, React Native, Node.js with Express.js, MySQL',
      contribution: 'Frontend & Backend Development, Mobile App Development, Admin Panel Implementation',
    },
  
    {
      title: 'Intelligent Waste Management Solution',
      image: waste,
      link: 'https://github.com/yourusername/waste-management',
      description:
        'An IoT-based system with a web dashboard to monitor waste bin levels using ultrasonic sensors and an ESP32. Sends WhatsApp alerts when bins are full. Frontend is built with HTML/CSS/JS and backend uses Node.js. Sensor logic is written in C++.',
      technologies: 'HTML, CSS, JavaScript, C++, Node.js (Express.js), ESP32, Ultrasonic Sensors, Arduino',
      contribution: 'Project Development and Implementation',
    },
    {
      title: 'Blog Application',
      image: blogApp,
      link: 'https://github.com/yourusername/blog-application',
      description:
        'A native Android app that allows users to create, read, update, and delete blog posts. Built using Java and XML in Android Studio, with SQLite for local storage. Offers a clean, user-friendly blogging experience.',
      technologies: 'Android Studio, Java, XML, SQLite',
      contribution: 'Full-stack Development',
    },
    {
      title: 'Portfolio Website with Claude AI Assistance',
      image: portfolioImg,
      link: 'https://github.com/jeewantha007/My-portfolio',
      description:
        'Developed and deployed a personal portfolio site to showcase skills and projects. Utilized Claude AI as a development assistant to enhance code quality and design. The site is built with React and Tailwind CSS, deployed on AWS using EC2 and S3, with Cloudflare handling DNS and security.',
      technologies: 'React, Claude AI, Tailwind CSS, AWS (EC2, S3), Cloudflare',
      contribution: 'Frontend Development, AI-Assisted Coding, AWS Deployment, DNS Management',
    },
    {
      title: 'Place Diary: Android App for Personalized Place Tracking',
      image: placeD,
      link: 'https://github.com/yourusername/place-diary-app',
      description:
        'Developed a mobile application to help users store and manage visited places. Features include adding, deleting, updating, and searching locations with details like title, description, images, date, and Google Maps-based location tagging.',
      technologies: 'React Native, Node.js with Express.js, Android Studio, MySQL',
      contribution: 'Backend & Frontend',
    },
  ];

  // Animation variants for different project cards
  const animationTypes = [
    { animation: "fade-up", delay: 100 },
    { animation: "fade-left", delay: 200 },
    { animation: "fade-right", delay: 300 },
    { animation: "zoom-in", delay: 150 },
    { animation: "fade-up-right", delay: 250 },
    { animation: "fade-up-left", delay: 350 },
  ];

  return (
    <div 
      className={`${darkMode ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'} transition-colors duration-300`}
      style={{ 
        backgroundPosition: `0px ${scrollPosition * 0.05}px`,
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Floating elements that respond to scroll */}
      <div 
        className="absolute left-0 w-full overflow-hidden pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <div 
          className={`${darkMode ? 'bg-orange-500/10' : 'bg-orange-500/5'} w-64 h-64 rounded-full absolute`}
          style={{ 
            top: '10%', 
            right: '15%', 
            transform: `translate(${scrollPosition * -0.03}px, ${scrollPosition * 0.02}px)`,
            filter: 'blur(40px)',
            transition: 'transform 0.1s ease-out'
          }}
        ></div>
        <div 
          className={`${darkMode ? 'bg-blue-500/10' : 'bg-blue-500/5'} w-80 h-80 rounded-full absolute`}
          style={{ 
            top: '40%', 
            left: '8%', 
            transform: `translate(${scrollPosition * 0.04}px, ${scrollPosition * 0.03}px)`,
            filter: 'blur(50px)',
            transition: 'transform 0.1s ease-out'
          }}
        ></div>
        <div 
          className={`${darkMode ? 'bg-purple-500/10' : 'bg-purple-500/5'} w-72 h-72 rounded-full absolute`}
          style={{ 
            bottom: '15%', 
            right: '10%', 
            transform: `translate(${scrollPosition * -0.02}px, ${scrollPosition * -0.03}px)`,
            filter: 'blur(45px)',
            transition: 'transform 0.1s ease-out'
          }}
        ></div>
      </div>

      {/* Works Section */}
      <div className="px-4 lg:px-6 py-8 max-w-7xl mx-auto w-full">
        <div 
          className={`mt-12 ${darkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'} rounded-lg p-8 transition-colors duration-300 w-full`}
          data-aos="fade-up"
          data-aos-duration="1200"
          style={{
            transform: `translateY(${Math.min(0, (scrollPosition - 200) * 0.02)}px)`,
            opacity: Math.max(0.8, 1 - (scrollPosition * 0.0008))
          }}
        >
          <h2 
            className="text-4xl font-bold text-center"
            data-aos="fade-down"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            Works & Projects
          </h2>
          <p 
            className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-center max-w-3xl mx-auto mt-4`}
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-duration="1000"
          >
            Here are some of the applications and tools I've built to solve real-world problems and sharpen my development skills.
          </p>

          {/* Project grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {projects.map((project, index) => (
              <a
                key={index}
                href={project.link || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="transform hover:-translate-y-2 hover:scale-105 hover:shadow-orange-400/40 transition-all duration-300 rounded-lg"
                data-aos={animationTypes[index % animationTypes.length].animation}
                data-aos-delay={animationTypes[index % animationTypes.length].delay + (index * 50)}
                data-aos-duration="1200"
                data-aos-offset={80 + (index % 3) * 30}
                style={{
                  transform: `translateY(${Math.min(0, (scrollPosition - (300 + index * 50)) * 0.03)}px)`,
                  opacity: Math.min(1, Math.max(0.5, (scrollPosition - (250 + index * 30)) * 0.002)),
                  transition: 'all 0.4s ease-out'
                }}
              >
                <div
                  className={`${darkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'} rounded-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300`}
                  style={{
                    boxShadow: `0 ${4 + scrollPosition * 0.002}px ${10 + scrollPosition * 0.004}px rgba(0,0,0,${darkMode ? '0.4' : '0.15'})`,
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  <div 
                    className="h-64 bg-zinc-800 overflow-hidden"
                    data-aos="zoom-in"
                    data-aos-delay={animationTypes[index % animationTypes.length].delay + 100 + (index * 30)}
                    data-aos-duration="900"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-in-out"
                      style={{
                        transform: `scale(${1 + Math.min(0.05, Math.max(0, (scrollPosition - (350 + index * 40)) * 0.0002))})`,
                        filter: `brightness(${1 + Math.min(0.1, Math.max(0, (scrollPosition - (350 + index * 40)) * 0.0003))})`,
                      }}
                    />
                  </div>
                  <div 
                    className="p-6"
                    data-aos="fade-up"
                    data-aos-delay={animationTypes[index % animationTypes.length].delay + 150 + (index * 30)}
                    data-aos-duration="900"
                  >
                    <h3 
                      className="text-xl font-bold"
                      data-aos="fade-right"
                      data-aos-delay={animationTypes[index % animationTypes.length].delay + 200 + (index * 30)}
                      data-aos-duration="800"
                    >
                      {project.title}
                    </h3>
                    <p 
                      className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-2`}
                      data-aos="fade-up"
                      data-aos-delay={animationTypes[index % animationTypes.length].delay + 250 + (index * 30)}
                      data-aos-duration="800"
                    >
                      {project.description}
                    </p>
                    {project.technologies && (
                      <p 
                        className="mt-3 text-sm font-medium text-orange-500"
                        data-aos="fade-up"
                        data-aos-delay={animationTypes[index % animationTypes.length].delay + 300 + (index * 30)}
                        data-aos-duration="700"
                      >
                        Tech Stack: {project.technologies}
                      </p>
                    )}
                    {project.contribution && (
                      <p 
                        className="mt-1 text-sm text-gray-500 italic"
                        data-aos="fade-up"
                        data-aos-delay={animationTypes[index % animationTypes.length].delay + 350 + (index * 30)}
                        data-aos-duration="700"
                      >
                        Contribution: {project.contribution}
                      </p>
                    )}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Works;