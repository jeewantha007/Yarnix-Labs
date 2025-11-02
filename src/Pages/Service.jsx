import React from 'react';
import { Globe, Leaf, Smartphone, Check, ArrowRight } from 'lucide-react';

export default function Service({ darkMode }) {
  const services = [
    {
      icon: <Globe size={36} />,
      title: "Brand Identity Design",
      description: "Bentos gives you the blocks & kits you need to create a true website within minutes."
    },
    {
      icon: <Leaf size={36} />,
      title: "Website Design",
      description: "Bentos gives you the blocks & kits you need to create a true website within minutes."
    },
    {
      icon: <Smartphone size={36} />,
      title: "Application Design",
      description: "Bentos gives you the blocks & kits you need to create a true website within minutes."
    }
  ];

  const pricingPlans = [
    {
      title: "Basic",
      tagline: "Have design ready to build? or small budget",
      price: "$15",
      period: "/hour",
      features: [
        "Need your wireframe",
        "Design with Figma, Framer",
        "Product Design",
        "Digital Marketing",
        "Custom Support"
      ],
      buttonText: "Order Now"
    },
    {
      title: "Standard",
      tagline: "Not have any design? Leave its for me",
      price: "$59",
      period: "/hour",
      features: [
        "Website Design",
        "Mobile Apps Design",
        "Product Design",
        "Digital Marketing",
        "Custom Support"
      ],
      buttonText: "Order Now"
    },
    {
      title: "Gold",
      tagline: "Have design ready to build? or small budget",
      price: "$100",
      period: "/hour",
      features: [
        "Website Design",
        "Mobile Apps Design",
        "Product Design",
        "Digital Marketing",
        "Custom Support"
      ],
      buttonText: "Order Now"
    }
  ];

  return (
    <div className={`${darkMode ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'} min-h-screen transition-colors duration-300`}>
      <div className="px-4 lg:px-6 py-12 max-w-7xl mx-auto w-full">
        {/* Services Section with Box */}
        <div className={`${darkMode ? 'bg-zinc-950 border border-zinc-800' : 'bg-white border border-gray-200'} rounded-xl p-8 mb-16 shadow-lg`}>
          <div className="text-center mb-12">
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2`}>Services</p>
            <h2 className="text-4xl font-bold">Quality Services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div 
                key={index} 
                className={`${darkMode ? 'bg-zinc-900 border border-zinc-800' : 'bg-gray-50 shadow-md border border-gray-100'} rounded-lg p-8 transition-colors duration-300 hover:transform hover:scale-105 hover:shadow-xl`}
              >
                <div className="mb-4 text-orange-500">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Section with Box */}
        <div className={`${darkMode ? 'bg-zinc-950 border border-zinc-800' : 'bg-white border border-gray-200'} rounded-xl p-8 shadow-lg`}>
          <div className="text-center mb-12">
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2`}>Pricing</p>
            <h2 className="text-4xl font-bold">Flexible Pricing Plan</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index} 
                className={`${darkMode ? 'bg-zinc-900 border border-zinc-800' : 'bg-gray-50 shadow-md border border-gray-100'} rounded-lg p-8 transition-colors duration-300 hover:shadow-xl relative overflow-hidden`}
              >
                {index === 1 && (
                  <div className="absolute -right-10 top-5 bg-orange-500 text-white px-10 py-1 rotate-45 text-sm font-medium">
                    Popular
                  </div>
                )}
                <h3 className="text-xl font-bold mb-3">{plan.title}</h3>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                  {plan.tagline}
                </p>
                
                <div className="mb-6">
                  <span className="text-3xl font-bold text-orange-500">{plan.price}</span>
                  <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{plan.period}</span>
                </div>
                
                <ul className="mb-6 space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check size={16} className="text-orange-500 mr-2 mt-1 flex-shrink-0" />
                      <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button 
                  className={`${index === 1 ? 'bg-orange-500 text-white' : darkMode ? 'bg-zinc-800 text-white' : 'bg-gray-200 text-gray-900'} px-4 py-2 rounded-lg flex items-center hover:bg-orange-600 hover:text-white transition duration-300 w-full justify-center`}
                >
                  {plan.buttonText}
                  <ArrowRight size={16} className="ml-2" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}