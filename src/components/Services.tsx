import React, { useEffect, useRef, useState } from 'react';
import { Code, Palette, Smartphone, Globe, Database, Zap, Wifi, Cpu, CircuitBoard, Bluetooth, Bolt } from 'lucide-react';

const Services: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Custom web applications built with modern frameworks and best practices for optimal performance and user experience.',
      features: ['HTML, CSS, JS','React.js', 'Node.js/Express', 'RESTful APIs', 'Database Integration']
    },

     {
      icon: Database,
      title: 'Backend Development',
      description: 'Robust server-side solutions with scalable architecture, secure APIs, and efficient database management.',
      features: ['API Development', 'Database Design', 'Cloud Services', 'Security Implementation']
    },

     {
      icon: Bolt,
      title: 'App Development',
      description: 'Cross-platform apps built for performance, scalability, and seamless user experiences—turning ideas into real solutions',
      features: ['Flutter / Dart', 'Firebase Integration', 'API Development & Integration',]
    },
    {
      icon: Wifi,
      title: 'IoT Development',
      description: 'Smart connected devices and IoT solutions that bridge the physical and digital worlds with real-time data processing.',
      features: ['ESP32/Arduino', 'Raspberry Pi', 'Sensor Integration', 'Cloud Connectivity']
    },
    {
      icon: CircuitBoard,
      title: 'Embedded Systems',
      description: 'Custom embedded solutions for automation, monitoring, and control systems with efficient hardware-software integration.',
      features: ['Microcontroller Programming', 'PCB Design', 'Real-time Systems', 'Hardware Debugging']
    },
   
    {
      icon: Bluetooth,
      title: 'Smart Home Automation',
      description: 'Intelligent home automation systems with voice control, mobile apps, and seamless device integration.',
      features: ['Home Assistant', 'Voice Control', 'Mobile Apps', 'Device Integration']
    },
    // {
    //   icon: Cpu,
    //   title: 'Hardware Integration',
    //   description: 'Seamless integration between hardware components and software applications for complete system solutions.',
    //   features: ['Sensor Networks', 'Data Acquisition', 'Protocol Implementation', 'System Integration']
    // }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-20 bg-slate-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Services</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Comprehensive development services to bring your digital vision to life with cutting-edge technology and creative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-blue-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-4'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6">
                <div className="p-4 bg-blue-600/20 rounded-xl w-fit group-hover:bg-blue-600/30 transition-colors duration-300 group-hover:scale-110 transform">
                  <service.icon className="w-8 h-8 text-blue-400" />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-400">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;