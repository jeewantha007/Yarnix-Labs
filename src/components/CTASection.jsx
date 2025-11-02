import React from 'react';
import { Download} from 'lucide-react';
import { Link } from 'react-router-dom';


const CTASection = ({ darkMode }) => {
  return (
    <div className={`${darkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'} rounded-lg p-12 mt-12 mb-16 mx-auto max-w-7xl transition-colors duration-300 w-full text-center`}>
      <h2 className="text-4xl font-bold">Are You Ready to kickstart your project with a touch of magic?</h2>
      <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-6 max-w-3xl mx-auto`}>
        Reach out and let's make it happen ✨. I'm also available for full-time or Part-time opportunities to push the boundaries of design and deliver exceptional work.
      </p>
      <div className="flex justify-center space-x-4 mt-8">
       <Link to="/contact">
  <button 
    className="bg-orange-500 text-white px-6 py-3 rounded-lg flex items-center hover:bg-orange-600 transition duration-300 cursor-pointer">
    Let's Talk <Download size={18} className="ml-2" />
  </button>
</Link>

      </div>
    </div>
  );
};

export default CTASection;