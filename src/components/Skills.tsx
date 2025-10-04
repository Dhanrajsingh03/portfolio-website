import React, { useEffect, useRef, useState } from 'react';

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'HTML', level: 95, color: 'bg-purple-500' },
        { name: 'CSS', level: 90, color: 'bg-blue-600' },
        { name: 'JAVA Script', level: 80, color: 'bg-green-500' },
        { name: 'React.js', level: 75, color: 'bg-pink-500' },
        { name: 'Tailwind CSS', level: 60, color: 'bg-cyan-500' },

      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 75, color: 'bg-green-600' },
        { name: 'Express.js', level: 60, color: 'bg-yellow-600' },
        { name: 'Mongo DB', level: 80, color: 'bg-blue-700' },
        { name: 'Firebase (Auth & Realtime DB)', level: 85, color: 'bg-green-700' },
        { name: 'API Development & Integration', level: 75, color: 'bg-red-600' }
      ]
    },
    {
      title: 'IoT & Embedded Systems',
      skills: [
        { name: 'Arduino / ESP32', level: 95, color: 'bg-pink-600' },
        { name: 'Raspberry Pi', level: 60, color: 'bg-blue-800' },
        { name: 'Sensor Integration', level: 85, color: 'bg-orange-600' },
        { name: 'IoT Cloud Connectivity', level: 75, color: 'bg-purple-600' },
        { name: 'Embedded C / C++', level: 90, color: 'bg-red-700' }
      ]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 bg-slate-800 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-bl from-purple-900/10 to-blue-900/10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise across various technologies and tools
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-4'
                }`}
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              <h3 className="text-2xl font-bold text-white mb-8 text-center">
                {category.title}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="group"
                    style={{ animationDelay: `${(categoryIndex * 0.2) + (skillIndex * 0.1)}s` }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-blue-400 font-semibold">{skill.level}%</span>
                    </div>

                    <div className="relative">
                      <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out relative overflow-hidden`}
                          style={{
                            width: isVisible ? `${skill.level}%` : '0%',
                            transitionDelay: `${(categoryIndex * 0.2) + (skillIndex * 0.1)}s`,
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Cloud */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-white text-center mb-12">Additional Skills</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Git & GitHub', 'VS Code', 'Android Studio', 'arduino IDE', 'Postman','Canva', 'Figma','Home Assistant',
              'Blynk', 'Cirkit Designer', 'Sensors'
            ].map((tech, index) => (
              <span
                key={tech}
                className={`px-4 py-2 bg-slate-700/50 text-gray-300 rounded-full border border-slate-600 hover:border-blue-500/50 hover:text-blue-400 transition-all duration-300 transform hover:scale-105 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-4'
                  }`}
                style={{ animationDelay: `${1 + (index * 0.05)}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;