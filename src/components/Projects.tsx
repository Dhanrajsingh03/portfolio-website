import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Eye, X, Mail, Linkedin } from 'lucide-react';
import ProjectModal from './ProjectModal';

// --- New Attractive Contact Modal UI ---
interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Gradient border effect */}
      <div
        className="relative w-full max-w-md rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 p-[1.5px]"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'slideInUpFade 0.4s ease-out forwards' }}
      >
        <div className="bg-slate-900 rounded-[15px] p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors duration-300"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>

          <h3 className="text-3xl font-bold text-center mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              Get In Touch
            </span>
          </h3>
          <p className="text-slate-400 text-center mb-8 text-sm">
            The source code for this project is private. Please feel free to reach out for access or collaboration!
          </p>

          <div className="space-y-4">
            {/* Email Link */}
            <a href="mailto:dhanrajku7856@gmail.com" className="group flex items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center mr-4 group-hover:bg-blue-500/20 transition-colors duration-300">
                <Mail className="w-5 h-5 text-blue-400" />
              </div>
              <span className="text-slate-200 text-sm sm:text-base break-all">dhanrajku7856@gmail.com</span>
            </a>

            {/* LinkedIn Link */}
            <a href="https://www.linkedin.com/in/dhanraj-kumar-490a6136a" target="_blank" rel="noopener noreferrer" className="group flex items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center mr-4 group-hover:bg-blue-500/20 transition-colors duration-300">
                <Linkedin className="w-5 h-5 text-blue-400" />
              </div>
              <span className="text-slate-200 text-sm sm:text-base">linkedin</span>
            </a>

            {/* GitHub Link */}
            {/* <a href="https://github.com/Dhanrajsingh03" target="_blank" rel="noopener noreferrer" className="group flex items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center mr-4 group-hover:bg-blue-500/20 transition-colors duration-300">
                <Github className="w-5 h-5 text-blue-400" />
              </div>
              <span className="text-slate-200 text-sm sm:text-base">github.com/Dhanrajsingh03</span>
            </a> */}
          </div>
        </div>
      </div>
    </div>
  );
};


// --- Main Projects Component ---
const Projects: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const projects = [
    {
      title: 'Cozyo Admin Panel',
      description: 'A web-based dashboard to manage users, vendors, room listings, bookings, and payments with real-time analytics and role-based access control.',
      image: 'https://i.postimg.cc/2yr6m3mz/admin.png',
      technologies: ['Flutter Web', 'Node.js + Express.js', 'Mongo DB', 'Cloudinary', 'Razorpay'],
      github: 'https://github.com/Dhanrajsingh03',
      live: '#',
      featured: true,
      fullDescription: 'A robust admin panel designed to manage the entire Cozyo rental platform efficiently. Features include role-based access control for superadmins, admins, managers, editors, and executives; management of users, vendors, and room listings; booking and payment tracking; coupon and commission management; and real-time analytics and reporting to ensure smooth platform operations.',
      duration: '6 months',
      team: '3 developers + 1 electronics engineer',
      role: 'IoT Developer & System Architect',
      challenges: [
        'Implementing secure role-based authentication and access control',
        'Managing large datasets for users, vendors, and bookings',
        'Real-time updates and dashboard performance optimization',
        'Integrating payments and commissions accurately',
        'Creating a user-friendly, responsive web interface'
      ],
      achievements: [
        'Reduced home energy consumption by 30%',
        'Achieved 99.5% device uptime with mesh networking',
        'Integrated 25+ different smart devices seamlessly',
        'Built custom PCBs for specialized sensors'
      ],
      gallery: [
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
        'https://images.pexels.com/photos/1571461/pexels-photo-1571461.jpeg',
        'https://images.pexels.com/photos/1571462/pexels-photo-1571462.jpeg',
        'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg'
      ]
    },
    {
      title: 'Smart Agriculture Monitoring System using IoT and AI',
      description: 'A smart agriculture system that uses IoT sensors and AI to monitor soil, weather, and crop conditions in real time, providing data-driven insights for efficient and sustainable farming.',
      image: 'https://i.postimg.cc/zfwwkbxt/iot-ai.png',
      technologies: ['ESP32', 'DHT22', 'Soil Moisture Sensor', 'pH Sensor', 'Nitrogen Sensor', 'Node.js', 'MongoDB', 'Python (AI Logic)', 'React.js', 'Tailwind CSS'],
      github: '#',
      live: '#',
      featured: true,
      fullDescription: 'A comprehensive weather monitoring station with multiple environmental sensors including temperature, humidity, pressure, wind speed, UV index, and air quality. Features real-time data visualization, historical trend analysis, weather predictions, and mobile alerts for extreme conditions.',
      duration: '1 months',
      team: 'Solo Project',
      role: 'Electronics & Software Developer',


      challenges: [
        'Maintaining accurate sensor calibration and real-time data transmission',
        'Integrating AI prediction models with IoT data streams',
        'Designing a responsive, user-friendly dashboard for farmers',
        'Ensuring reliable WiFi connectivity in rural environments'
      ],
      achievements: [
        'Achieved ±0.1°C temperature accuracy',
        'Built solar-powered system with 30-day battery backup',
        'Created predictive models with 85% accuracy',
        'Deployed 5 stations across different climate zones'
      ],
      gallery: [
        'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg',
        'https://images.pexels.com/photos/1118874/pexels-photo-1118874.jpeg',
        'https://images.pexels.com/photos/1118875/pexels-photo-1118875.jpeg',
        'https://images.pexels.com/photos/1118876/pexels-photo-1118876.jpeg'
      ]
    },
    {
      title: 'ICATEET-2026 Conference Website',
      description: 'Led the front-end development of our college’s official conference website (ICATEET-2026), building a responsive multi-page platform with interactive and user-friendly UI components.',
      image: 'https://i.postimg.cc/NFW8G1NX/Screenshot-2025-10-05-162605.png',
      technologies: ['HTML', 'CSS', 'JAVA Script', 'Firebase'],
      github: '#',
      live: 'https://ngp-conference.web.app/',
      featured: false,
    },
    {
      title: 'Tech Titans Club Website',
      description: 'This is official college club website. The website features a modern design with smooth animations and responsive layout, providing information about the club\'s activities, events, and projects.',
      image: 'https://i.postimg.cc/nLrPztpY/Screenshot-2025-10-05-164634.png',
      technologies: ['React.js', 'Tailwind CSS', 'Firebase', 'Framer Motion'],
      github: '#',
      live: 'https://techtitans-13.web.app/',
      featured: false,
    },
    {
      title: 'The Sensors - Electronics Projects Portfolio',
      description: 'This website is showcases a variety of electronics projects. It features tutorials, project ideas, and resources, serving as a student project portfolio that demonstrates practical applications and innovative electronics work.',
      image: 'https://i.postimg.cc/L4bhY4H2/Screenshot-2025-10-05-163513.png',
      technologies: ['HTML', 'CSS', 'JAVA Script', 'Firebase'],
      github: '#',
      live: 'https://the-sensors-13.web.app/',
      featured: false,
    },
    {
      title: 'Women Safety Device',
      description: 'A GPS & GSM-based smart device for women’s safety. Sends real-time location alerts during emergencies.',
      image: 'https://i.postimg.cc/hGhQ321B/WSD.jpg',
      technologies: ['Arduino nano', 'SIM 800L', 'GPS Modul', 'ESP32 CAM', 'Display','Push Button'],
      github: '#',
      live: 'https://drive.google.com/file/d/1Tp6Ez7CY4jAXAaC-Ae-GC-g5lm1OsMFM/view',
      featured: false,
    },

    {
      title: 'Smart Waste Segregation System',
      description: 'A smart waste segregation system that automatically sorts waste and sends real-time alerts when the bin is full. ',
      image: 'https://raw.githubusercontent.com/TheSensors/thesensorsimage/refs/heads/main/project.jpg',
      technologies: ['Arduino uno', 'SIM 800L', 'GPS Modul', 'Ultrasonic Sensors', 'IR Sensor','Rain Sensor', 'Stepper Motor'],
      github: '#',
      live: 'https://drive.google.com/file/d/1x0zUL3EUGqwBdBRO3lgFnX70__9_3xMk/view',
      featured: false,
    },

    {
      title: 'Space Rover',
      description: 'A GPS & GSM-based smart device for women’s safety. Sends real-time location alerts during emergencies.',
      image: 'https://raw.githubusercontent.com/TheSensors/thesensorsproject/refs/heads/main/rover.jpg',
      technologies: ['Arduino uno', 'Moter Driver', 'Gear Moter', 'ESP32 CAM', 'Ultrasonic Sensors',],
      github: '#',
      live: 'https://drive.google.com/file/d/142oa2xXN14mmfRhzoN8nkILqiS83mbQQ/view',
      featured: false,
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const openProjectModal = (project: any) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeProjectModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const openContactModal = () => setIsContactModalOpen(true);
  const closeContactModal = () => setIsContactModalOpen(false);

  return (
    <>
      <section
        id="projects"
        ref={sectionRef}
        className="py-20 bg-slate-800 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-bl from-purple-900/20 to-blue-900/20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mb-6"></div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Showcasing a selection of projects that demonstrate my technical skills and creative problem-solving abilities.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {projects.filter(p => p.featured).map((project, index) => (
              <div
                key={project.title}
                className={`group relative bg-slate-700/30 rounded-2xl overflow-hidden border border-slate-600 hover:border-blue-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 cursor-pointer ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-4'}`}
                style={{ animationDelay: `${index * 0.2}s` }}
                onClick={() => openProjectModal(project)}
              >
                <div className="relative overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">{project.title}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 text-sm bg-blue-600/20 text-blue-300 rounded-full border border-blue-600/30">{tech}</span>
                    ))}
                  </div>
                  <div className="text-sm text-blue-400 font-semibold">Click to learn more →</div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-3xl font-bold text-white text-center mb-12">More Notable Projects</h3>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
              {projects.filter(p => !p.featured).map((project, index) => (
                <div
                  key={project.title}
                  className={`group bg-slate-700/30 rounded-xl overflow-hidden border border-slate-600 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-4'}`}
                  style={{ animationDelay: `${(index + projects.filter(p => p.featured).length) * 0.1}s` }}
                >
                  <div className="relative overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors duration-300">
                      {project.title}
                    </h4>
                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs bg-purple-600/20 text-purple-300 rounded border border-purple-600/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-3">
                      <button
                        onClick={openContactModal}
                        className="flex items-center px-3 py-2 text-sm bg-slate-600 text-white rounded hover:bg-slate-500 transition-colors duration-300 interactive"
                      >
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </button>
                      <a
                        href={project.live}
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center px-3 py-2 text-sm bg-purple-600 text-white rounded hover:bg-purple-500 transition-colors duration-300 interactive"
                      >
                        <ExternalLink className="w-4 h-4 mr-1" />
                        See
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeProjectModal}
      />
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={closeContactModal}
      />
    </>
  );
};

export default Projects;