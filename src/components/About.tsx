import React, { useEffect, useRef, useState } from 'react';
import { Code2, Database, Globe, Smartphone, Cpu, Zap, Wifi, Microwave as Microchip } from 'lucide-react';

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const skills = [
    { name: 'Frontend Development', level: 90, icon: Globe, color: 'bg-blue-500' },
    { name: 'Backend Development', level: 75, icon: Database, color: 'bg-green-500' },
    { name: 'App Development', level: 60, icon: Zap, color: 'bg-yellow-500' },
    { name: 'IoT Development', level: 85, icon: Wifi, color: 'bg-purple-500' },
    { name: 'Embedded Systems', level: 70, icon: Microchip, color: 'bg-orange-500' },
    { name: 'Hardware Integration', level: 65, icon: Cpu, color: 'bg-red-500' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Optional: unobserve after it becomes visible so the animation doesn't re-trigger
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 } // Lowered threshold for better mobile detection
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 bg-slate-800 relative overflow-hidden" // overflow-hidden is the key reason for the issue
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Using a more subtle vertical animation that works well on all screen sizes */}
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
            <div className="relative">
              {/* Responsive image container */}
              <div className="w-64 h-64 sm:w-80 sm:h-80 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full animate-pulse"></div>
                <div className="absolute inset-2 bg-slate-800 rounded-full flex items-center justify-center">
                  <img
                    src="https://i.postimg.cc/J4dYCD2W/Gemini-Generated-Image-hdq35chdq35chdq3.png"
                    alt="Profile"
                    className="w-full h-full p-[10px] rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-white mb-4">
                Crafting Digital Excellence
              </h3>

              <p className="text-gray-300 text-lg leading-relaxed">
                Hi, I’m Dhanraj Singh, a passionate Full Stack Web Developer with strong expertise in both front-end and back-end development. I love building responsive and scalable web and mobile applications using modern tools like React, Node.js, Flutter, Firebase, and MongoDB. My focus is on creating user-friendly, impactful solutions that bring ideas to life.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed">
                Alongside software development, I also explore IoT and embedded systems, where I merge hardware with code to build innovative prototypes and real-world applications. Curious and driven, I’m always eager to learn new technologies, take on challenges, and transform creative ideas into meaningful digital experiences.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="text-center p-4 bg-slate-700/50 rounded-lg backdrop-blur-sm">
                  <div className="text-3xl font-bold text-blue-400">10+</div>
                  <div className="text-gray-300">IoT & Web Projects</div>
                </div>
                <div className="text-center p-4 bg-slate-700/50 rounded-lg backdrop-blur-sm">
                  <div className="text-3xl font-bold text-purple-400">2+</div>
                  <div className="text-gray-300">Years in Electronics</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-3xl font-bold text-white text-center mb-12">Technical Expertise</h3>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className={`group p-6 bg-slate-700/30 backdrop-blur-sm rounded-xl border border-slate-600/50 hover:border-slate-500 transition-all duration-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-slate-600 rounded-lg mr-4 group-hover:scale-110 transition-transform duration-300">
                    <skill.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold text-white">{skill.name}</h4>
                </div>

                <div className="relative">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                      style={{
                        width: isVisible ? `${skill.level}%` : '0%',
                        transitionDelay: `${index * 0.2}s`,
                      }}
                    ></div>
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

export default About;