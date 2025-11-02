import React from 'react';

const Footer = ({ darkMode }) => {
  return (
    <footer className={`py-6 border-t ${darkMode ? 'border-zinc-800' : 'border-gray-200'} transition-colors duration-300`}>
      <div className="container mx-auto px-4 lg:px-6 flex flex-col md:flex-row justify-between items-center max-w-7xl text-center md:text-left">
        <div>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            © 2025 <span className="text-orange-500 font-semibold">Jeewantha</span>. All Rights Reserved.
          </p>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Crafted with ❤️ using <span className="italic">theme_ocean</span>
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Designed & Developed by <span className="text-orange-500 font-semibold">Jeewantha Sandeepa</span></p>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Email: <a href="mailto:Hajsandeepa@gmail.com" className="underline hover:text-orange-500">Hajsandeepa@gmail.com"</a></p>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Aspiring Software Engineer | Passionate about  Fullstack Development, IoT & AI</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
