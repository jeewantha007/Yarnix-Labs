import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Send ,Linkedin,Github} from 'lucide-react';
import emailjs from '@emailjs/browser';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Contact({ darkMode }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const formRef = useRef(null);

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

  // Track scroll position for parallax effects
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceID = 'service_tnrexeq';   // your EmailJS service ID
    const templateID = 'template_gmvlfdk'; // your EmailJS template ID
    const publicKey = 'UiQpYz86QYPZFd2vG'; // your EmailJS public key

    emailjs.send(serviceID, templateID, formData, publicKey)
      .then(() => {
        setSubmitStatus('success');
        setIsSubmitting(false);
        setFormData({ fullName: '', email: '', message: '' });
        setTimeout(() => setSubmitStatus(null), 5000);
      })
      .catch(() => {
        setSubmitStatus('error');
        setIsSubmitting(false);
      });
  };

  return (
    <div 
      className={`${darkMode ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'} min-h-screen transition-colors duration-300`}
      style={{ 
        backgroundPosition: `0px ${scrollPosition * 0.05}px`,
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Floating background elements */}
      <div 
        className="absolute left-0 w-full overflow-hidden pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <div 
          className={`${darkMode ? 'bg-orange-500/10' : 'bg-orange-500/5'} w-64 h-64 rounded-full absolute`}
          style={{ 
            top: '15%', 
            right: '10%', 
            transform: `translate(${scrollPosition * -0.04}px, ${scrollPosition * 0.02}px)`,
            filter: 'blur(40px)',
            transition: 'transform 0.1s ease-out'
          }}
        ></div>
        <div 
          className={`${darkMode ? 'bg-blue-500/10' : 'bg-blue-500/5'} w-80 h-80 rounded-full absolute`}
          style={{ 
            bottom: '20%', 
            left: '5%', 
            transform: `translate(${scrollPosition * 0.03}px, ${scrollPosition * -0.02}px)`,
            filter: 'blur(50px)',
            transition: 'transform 0.1s ease-out'
          }}
        ></div>
      </div>

      <div className="px-4 lg:px-6 py-16 md:py-24 max-w-7xl mx-auto w-full relative">
        {/* Contact Header */}
        <div 
          className="text-center mb-8 md:mb-16"
          data-aos="fade-down"
          data-aos-duration="1000"
          data-aos-delay="100"
          style={{
            transform: `translateY(${Math.min(0, (scrollPosition - 100) * 0.02)}px)`,
            opacity: Math.max(0.8, 1 - (scrollPosition * 0.0008))
          }}
        >
          <p 
            className={`${darkMode ? 'text-orange-400' : 'text-orange-600'} text-sm uppercase font-semibold mb-2`}
            data-aos="fade-up"
            data-aos-delay="200"
          >
            contact
          </p>
          <h2 
            className="text-3xl md:text-4xl font-bold"
            data-aos="fade-up" 
            data-aos-delay="300"
          >
            Get in Touch with Me!
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Contact Information */}
          <div 
            className={`${darkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'} rounded-lg p-6 md:p-12 transition-colors duration-300 h-full order-2 lg:order-1`}
            data-aos="fade-right"
            data-aos-delay="400"
            data-aos-duration="1200"
            style={{
              transform: `translateX(${Math.min(0, (scrollPosition - 200) * 0.03)}px)`,
              boxShadow: `0 ${4 + scrollPosition * 0.002}px ${10 + scrollPosition * 0.004}px rgba(0,0,0,${darkMode ? '0.4' : '0.15'})`,
            }}
          >
            {/* Contact Number */}
            <div 
              className="mb-8 md:mb-16"
              data-aos="zoom-in-up"
              data-aos-delay="500"
            >
              <div className="flex items-start">
                <div 
                  className="bg-orange-500 p-3 rounded-full mr-5 shrink-0"
                  data-aos="zoom-in"
                  data-aos-delay="600"
                  style={{
                    transform: `scale(${1 + Math.min(0.1, Math.max(0, (scrollPosition - 250) * 0.0003))})`,
                    transition: 'transform 0.2s ease'
                  }}
                >
                  <Phone size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-medium mb-2">Contact Number:</h3>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-base md:text-lg`}>
                    +94 074 024 6010
                  </p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div
              data-aos="zoom-in-up"
              data-aos-delay="700"
            >
              <div className="flex items-start">
                <div 
                  className="bg-orange-500 p-3 rounded-full mr-5 shrink-0"
                  data-aos="zoom-in"
                  data-aos-delay="800"
                  style={{
                    transform: `scale(${1 + Math.min(0.1, Math.max(0, (scrollPosition - 300) * 0.0003))})`,
                    transition: 'transform 0.2s ease'
                  }}
                >
                  <Mail size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-medium mb-2">Email Me:</h3>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-base md:text-lg break-words`}>
                    Hajsandeepa@gmail.com
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Links - Mobile only */}
            <div className="mt-8 block lg:hidden">
              <h3 className="text-lg md:text-xl font-medium mb-4">Find Me On:</h3>
              <div className="flex space-x-4">
                <a 
                  href="https://linkedin.com/in/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`${darkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-gray-100 hover:bg-gray-200'} p-3 rounded-full transition-colors duration-300`}
                >
                  <Linkedin size={20} className={darkMode ? 'text-white' : 'text-gray-700'} />
                </a>
                <a 
                  href="https://github.com/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`${darkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-gray-100 hover:bg-gray-200'} p-3 rounded-full transition-colors duration-300`}
                >
                  <Github size={20} className={darkMode ? 'text-white' : 'text-gray-700'} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div 
            className={`${darkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'} rounded-lg p-6 md:p-12 lg:col-span-2 transition-colors duration-300 h-full order-1 lg:order-2`}
            data-aos="fade-left"
            data-aos-delay="500"
            data-aos-duration="1200"
            style={{
              transform: `translateX(${Math.min(0, (scrollPosition - 200) * -0.03)}px)`,
              boxShadow: `0 ${4 + scrollPosition * 0.002}px ${10 + scrollPosition * 0.004}px rgba(0,0,0,${darkMode ? '0.4' : '0.15'})`,
            }}
            ref={formRef}
          >
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
                {/* Full Name */}
                <div
                  data-aos="fade-up"
                  data-aos-delay="600"
                >
                  <label 
                    htmlFor="fullName" 
                    className={`block mb-2 md:mb-3 text-base md:text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`w-full p-3 md:p-4 rounded-lg text-base md:text-lg ${
                      darkMode 
                        ? 'bg-zinc-800 border-zinc-700 text-white' 
                        : 'bg-white border-gray-300 text-gray-900'
                    } border focus:outline-none focus:ring-2 focus:ring-orange-500`}
                    required
                  />
                </div>

                {/* Email Address */}
                <div
                  data-aos="fade-up"
                  data-aos-delay="700"
                >
                  <label 
                    htmlFor="email" 
                    className={`block mb-2 md:mb-3 text-base md:text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full p-3 md:p-4 rounded-lg text-base md:text-lg ${
                      darkMode 
                        ? 'bg-zinc-800 border-zinc-700 text-white' 
                        : 'bg-white border-gray-300 text-gray-900'
                    } border focus:outline-none focus:ring-2 focus:ring-orange-500`}
                    required
                  />
                </div>
              </div>

              {/* Message */}
              <div 
                className="mb-6 md:mb-10"
                data-aos="fade-up"
                data-aos-delay="800"
              >
                <label 
                  htmlFor="message" 
                  className={`block mb-2 md:mb-3 text-base md:text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  className={`w-full p-3 md:p-4 rounded-lg text-base md:text-lg ${
                    darkMode 
                      ? 'bg-zinc-800 border-zinc-700 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  } border focus:outline-none focus:ring-2 focus:ring-orange-500`}
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <div
                data-aos="zoom-in"
                data-aos-delay="900"
              >
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`bg-orange-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg flex items-center justify-center hover:bg-orange-600 transition duration-300 text-base md:text-lg w-full md:w-auto ${
                    isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                  style={{
                    transform: submitStatus ? 'scale(1)' : `scale(${1 + Math.min(0.05, Math.max(0, (scrollPosition - 350) * 0.0002))})`,
                    transition: 'transform 0.3s ease, background-color 0.3s ease'
                  }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Me Message'}
                  <Send size={18} className="ml-2 md:ml-3" />
                </button>
              </div>

              {/* Form Status */}
              {submitStatus === 'success' && (
                <div 
                  className="mt-6 p-4 bg-green-500 text-white rounded-lg text-base md:text-lg flex items-center justify-between"
                  data-aos="fade-up"
                >
                  <span>Thank you! Your message has been sent successfully.</span>
                  <button 
                    onClick={() => setSubmitStatus(null)} 
                    className="ml-2 p-1 hover:bg-green-600 rounded-full transition-colors duration-300"
                  >
                    ×
                  </button>
                </div>
              )}
              {submitStatus === 'error' && (
                <div 
                  className="mt-6 p-4 bg-red-500 text-white rounded-lg text-base md:text-lg flex items-center justify-between"
                  data-aos="fade-up"
                >
                  <span>Oops! Something went wrong. Please try again later.</span>
                  <button 
                    onClick={() => setSubmitStatus(null)} 
                    className="ml-2 p-1 hover:bg-red-600 rounded-full transition-colors duration-300"
                  >
                    ×
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
        
        {/* Map Section */}
        <div 
          className={`${darkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'} rounded-lg p-6 mt-6 md:mt-10 transition-colors duration-300 w-full`}
          data-aos="fade-up"
          data-aos-delay="800"
          data-aos-duration="1200"
          style={{
            transform: `translateY(${Math.min(0, (scrollPosition - 400) * 0.02)}px)`,
            boxShadow: `0 ${4 + scrollPosition * 0.002}px ${10 + scrollPosition * 0.004}px rgba(0,0,0,${darkMode ? '0.4' : '0.15'})`,
          }}
        >
          <div className="flex items-center mb-6">
            <div 
              className="bg-orange-500 p-3 rounded-full mr-5"
              data-aos="zoom-in"
              data-aos-delay="900"
            >
              <MapPin size={24} className="text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-medium">Find Me Here</h3>
          </div>
          <div 
            className="w-full h-64 md:h-96 rounded-lg overflow-hidden"
            data-aos="zoom-in"
            data-aos-delay="1000"
          >
 <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.6607763407037!2d79.9619554043075!3d6.931087475079694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae256e2956b8a25%3A0x4b93ebbc0617702e!2sWelivita!5e0!3m2!1sen!2slk!4v1747324961787!5m2!1sen!2slk"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  className="filter grayscale hover:grayscale-0 transition-all duration-500"
/>


          </div>
        </div>
      </div>
    </div>
  );
}