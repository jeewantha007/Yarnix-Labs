import React, { useEffect, useState } from 'react';
import { Calendar, BookOpen, Award, Mail, Phone, Linkedin, Github, Download } from 'lucide-react';
import profilePic from '../assets/image.png'; // Adjust path as needed
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function About({ darkMode }) {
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

  const experiences = [
    {
      period: "2024-2025",
      title: "Advanced Full Stack Development Training",
      company: "ACPT – Academy of Computer Programming and Training"
    }
  ];

  const education = [
    {
      period: "2024 - 2025",
      title: "BSc (Hons) Computer Science (Software Engineering)",
      institution: "University of Wolverhampton"
    },
    {
      period: "2022 - 2024",
      title: "Pearson BTEC HND in Computing (Information Technology)",
      institution: "CINEC Campus"
    },
    {
      period: "2019",
      title: "GCE Advanced Level",
    }
  ];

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
              top: '15%', 
              left: '8%', 
              transform: `translate(${scrollPosition * 0.03}px, ${scrollPosition * 0.02}px)`,
              filter: 'blur(40px)',
              transition: 'transform 0.1s ease-out'
            }}
          ></div>
          <div 
            className={`${darkMode ? 'bg-blue-500/10' : 'bg-blue-500/5'} w-96 h-96 rounded-full absolute`}
            style={{ 
              top: '45%', 
              right: '5%', 
              transform: `translate(${scrollPosition * -0.04}px, ${scrollPosition * 0.03}px)`,
              filter: 'blur(60px)',
              transition: 'transform 0.1s ease-out'
            }}
          ></div>
          <div 
            className={`${darkMode ? 'bg-purple-500/10' : 'bg-purple-500/5'} w-80 h-80 rounded-full absolute`}
            style={{ 
              bottom: '10%', 
              left: '20%', 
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
          </div>

          {/* Intro Section */}
          <div 
            className={`${darkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'} rounded-lg p-8 col-span-1 lg:col-span-2 transition-colors duration-300 w-full`}
            data-aos="fade-left"
            data-aos-delay="200"
            data-aos-duration="1200"
            style={{ 
              transform: `translateY(${scrollPosition * -0.015}px)`,
              opacity: Math.max(0.8, 1 - (scrollPosition * 0.0008))
            }}
          >
            <p 
              className={`${darkMode ? 'text-orange-400' : 'text-orange-600'} text-sm uppercase font-semibold mb-2`}
              data-aos="fade-down"
              data-aos-delay="400"
            >
              Software Engineer
            </p>
            <h1 
              className="text-3xl lg:text-4xl font-bold mb-4"
              data-aos="fade-up"
              data-aos-delay="500"
              data-aos-anchor-placement="top-bottom"
              style={{ 
                transform: `translateX(${Math.min(0, (scrollPosition - 50) * -0.1)}px)`,
                transition: 'transform 0.3s ease-out'
              }}
            >
              Hi! I'm Jeewantha,
            </h1>
            <p 
              className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} text-lg leading-relaxed`}
              data-aos="fade-up"
              data-aos-delay="600"
            >
              A Software Engineer with experience in building responsive and efficient web and mobile applications. I specialize in JavaScript, Java, and frameworks like React.js, React Native, Express.js, and Spring Boot. With a strong background in MySQL and GitHub for version control, I focus on delivering scalable and high-performance solutions.
            </p>
          </div>
        </div>

        {/* Experience & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-10">
          {/* Experience Section */}
          <div 
            className={`${darkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'} rounded-lg p-8`}
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-offset="100"
            style={{
              transform: `translateY(${Math.min(0, (scrollPosition - 300) * 0.03)}px)`,
              transition: 'transform 0.3s ease-out'
            }}
          >
            <h2 
              className="text-2xl font-bold mb-6"
              data-aos="fade-right"
              data-aos-delay="300"
            >
              Experience
            </h2>
            {experiences.map((exp, index) => (
              <div 
                key={index} 
                className="mb-6 flex"
                data-aos="zoom-in-up"
                data-aos-delay={400 + index * 100}
                style={{
                  transform: `translateX(${Math.min(0, (scrollPosition - 400) * -0.05)}px)`,
                  opacity: Math.min(1, Math.max(0.5, (scrollPosition - 300) * 0.002)),
                  transition: 'all 0.4s ease-out'
                }}
              >
                <div className="mr-4">
                  <div 
                    className={`p-2 rounded-lg ${darkMode ? 'bg-zinc-800' : 'bg-orange-100'}`}
                    data-aos="zoom-in"
                    data-aos-delay={450 + index * 100}
                    style={{
                      transform: `scale(${1 + Math.min(0.2, Math.max(0, (scrollPosition - 350) * 0.0005))})`,
                      transition: 'transform 0.2s ease'
                    }}
                  >
                    <Calendar size={20} className={darkMode ? 'text-white' : 'text-orange-500'} />
                  </div>
                </div>
                <div>
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{exp.period}</span>
                  <h3 className="text-xl font-medium mt-1">{exp.title}</h3>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-1`}>{exp.company}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Education Section */}
          <div 
            className={`${darkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'} rounded-lg p-8`}
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-offset="100"
            style={{
              transform: `translateY(${Math.min(0, (scrollPosition - 350) * 0.03)}px)`,
              transition: 'transform 0.3s ease-out'
            }}
          >
            <h2 
              className="text-2xl font-bold mb-6"
              data-aos="fade-right"
              data-aos-delay="400"
            >
              Education
            </h2>
            {education.map((edu, index) => (
              <div 
                key={index} 
                className="mb-6 flex"
                data-aos="zoom-in-up"
                data-aos-delay={500 + index * 100}
                style={{
                  transform: `translateX(${Math.min(0, (scrollPosition - (450 + index * 50)) * -0.05)}px)`,
                  opacity: Math.min(1, Math.max(0.5, (scrollPosition - (350 + index * 50)) * 0.002)),
                  transition: 'all 0.4s ease-out'
                }}
              >
                <div className="mr-4">
                  <div 
                    className={`p-2 rounded-lg ${darkMode ? 'bg-zinc-800' : 'bg-orange-100'}`}
                    data-aos="zoom-in"
                    data-aos-delay={550 + index * 100}
                    style={{
                      transform: `scale(${1 + Math.min(0.2, Math.max(0, (scrollPosition - (400 + index * 50)) * 0.0005))})`,
                      transition: 'transform 0.2s ease'
                    }}
                  >
                    <BookOpen size={20} className={darkMode ? 'text-white' : 'text-orange-500'} />
                  </div>
                </div>
                <div>
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{edu.period}</span>
                  <h3 className="text-xl font-medium mt-1">{edu.title}</h3>
                  {edu.institution && <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-1`}>{edu.institution}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Section */}
        <div 
          className={`${darkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'} rounded-lg p-8`}
          data-aos="fade-up"
          data-aos-delay="400"
          data-aos-offset="150"
          style={{
            transform: `translateY(${Math.min(0, (scrollPosition - 600) * 0.02)}px)`,
            opacity: Math.min(1, Math.max(0.2, (scrollPosition - 500) * 0.001)),
            transition: 'all 0.5s ease-out'
          }}
        >
          <h2 
            className="text-2xl font-bold mb-6"
            data-aos="fade-right"
            data-aos-delay="500"
          >
            Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Web Development", skills: "HTML, CSS, JavaScript, React" },
              { title: "Backend Development", skills: "Node.js, Express.js, Spring Boot, MySQL" },
              { title: "Mobile App Development", skills: "React Native, Java" },
              { title: "Version Control", skills: "Git, GitHub" },
              { title: "Cloud & Hosting", skills: "AWS" },
              { title: "Development Tools", skills: "VS Code, IntelliJ IDEA, Postman" },
            ].map((skill, index) => (
              <div 
                key={index} 
                className={`${darkMode ? 'bg-zinc-800' : 'bg-gray-50'} p-4 rounded-lg`}
                data-aos="zoom-in"
                data-aos-delay={600 + index * 50}
                style={{
                  transform: `translateY(${Math.min(0, (scrollPosition - (650 + index * 30)) * 0.04)}px) 
                              scale(${1 + Math.min(0.05, Math.max(0, (scrollPosition - (700 + index * 30)) * 0.0003))})`,
                  boxShadow: `0 ${3 + scrollPosition * 0.003}px ${8 + scrollPosition * 0.005}px rgba(0,0,0,${darkMode ? '0.3' : '0.1'})`,
                  transition: 'all 0.3s ease'
                }}
              >
                <div className="flex items-center mb-2">
                  <div 
                    className={`p-2 rounded-lg mr-2 ${darkMode ? 'bg-zinc-700' : 'bg-orange-100'}`}
                    data-aos="flip-left"
                    data-aos-delay={650 + index * 50}
                    style={{
                      transform: `rotate(${scrollPosition * 0.005}deg)`,
                      transition: 'transform 0.2s ease'
                    }}
                  >
                    <Award size={20} className={darkMode ? 'text-white' : 'text-orange-500'} />
                  </div>
                  <h3 className="text-lg font-medium">{skill.title}</h3>
                </div>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{skill.skills}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}