import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const experiences = [
    {
      title: 'Embedded Systems Intern',
      company: 'NIELIT Patna.',
      period: 'Jun 2025 – Jul 2025',
      location: 'Patna, Bihar',
      description: 'Gained hands-on experience in embedded systems development through a 4-week industrial training & internship. Worked on microcontroller programming, interfacing sensors, and designing IoT-based applications.',
      achievements: [
        'Completed certified training in Embedded Systems & IoT with A Grade',
        'Designed and implemented basic sensor-based monitoring systems',
        'Developed skills in C programming, microcontrollers, and hardware interfacing'
      ]
    },
    {
      title: 'Inplant Trainee',
      company: 'Tool Room & Training Centre (MSME), Patna',
      period: 'Oct 2024 – Nov 2024',
      location: 'Patna, Bihar',
      description: 'Completed a 1-month Inplant Training Program focused on industrial tools, machines, and manufacturing practices. Gained exposure to hands-on operations, technical drawings, and industrial workflows.',
      achievements: [
        'Worked with CNC machines, lathe, and milling tools',
        'Learned basics of production processes and industrial safety',
        'Acquired practical skills in tool room operations and machining'
      ]
    },
    {
      title: 'Web Developer',
      company: '', // This will be hidden since it's empty
      period: '2.5 Years Experience',
      location: '', // This will be hidden since it's empty
      description: 'Worked as a Full-Stack Developer with 2.5 Years of hands-on experience in building responsive and interactive web applications.',
      achievements: [
        'Built responsive web pages using HTML, CSS, JavaScript, React.js, and TailwindCSS.',
        'Worked on REST APIs, integrating with MongoDB and Firebase for backend functionality.',
        'Assisted in deploying live projects on Vercel and Firebase.'
      ]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // Animate only once
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-16 bg-slate-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg')] bg-cover bg-center opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            A journey through roles that shaped my expertise in building exceptional digital solutions.
          </p>
        </div>

        <div className="relative">
          {/* --- RESPONSIVE TIMELINE LINE --- */}
          {/* On mobile, it's on the left. On desktop, it moves to the center. */}
          <div className="absolute top-0 h-full w-0.5 bg-gradient-to-b from-blue-400/30 to-purple-600/30 left-4 md:left-1/2 md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                // On mobile, this is a block. On desktop, it's a flex container for the alternating layout.
                className={`relative md:flex md:items-center ${
                  index % 2 !== 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* --- RESPONSIVE TIMELINE DOT --- */}
                <div className="absolute top-1 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-900 z-10 left-4 -translate-x-1/2 md:left-1/2"></div>

                {/* --- SPACER for Desktop --- */}
                {/* This empty div pushes the card to the other side on desktop */}
                <div className="hidden md:block md:w-1/2"></div>

                {/* --- CONTENT CARD --- */}
                <div
                  className={`w-full pl-10 md:pl-0 md:w-1/2 group ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  } transition-all duration-700 ease-out`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className={`bg-slate-800/80 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20 transform hover:scale-105 ${
                      index % 2 === 0 ? 'md:ml-8' : 'md:mr-8'
                  }`}>
                    <div className="flex items-center mb-3">
                      <div className="p-2 bg-blue-600/20 rounded-md mr-3 group-hover:bg-blue-600/30 transition-colors duration-300">
                        <Briefcase className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                          {exp.title}
                        </h3>
                        {exp.company && (
                          <h4 className="text-blue-400 font-semibold text-sm">{exp.company}</h4>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center text-gray-400 text-sm mb-4 gap-x-4 gap-y-1">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1.5" />
                        {exp.period}
                      </div>
                      {exp.location && (
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1.5" />
                          {exp.location}
                        </div>
                      )}
                    </div>

                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <div>
                      <h5 className="text-white font-semibold text-sm mb-2">Key Achievements:</h5>
                      <ul className="space-y-1.5 text-sm">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li
                            key={achIndex}
                            className="flex items-start text-gray-300"
                          >
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3 mt-1.5 flex-shrink-0"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;