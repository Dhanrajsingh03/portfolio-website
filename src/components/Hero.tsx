import React, { useEffect, useState, useCallback } from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

interface HeroProps {
  onSectionChange: (section: string) => void;
}

// Data and constants outside the component
const socialLinks = [
  // **Remember to update these placeholder URLs!**
  { icon: Github, href: 'https://github.com/Dhanrajsingh03', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/dhanraj-kumar-490a6136a', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:dhanrajku7856@gmail.com', label: 'Email' }
];

const TITLES = [
  "Full-Stack Developer",
  "App Developer",
  "IOT Developer",
  "UI/UX Designer",
  "Electronics Engineer"
];

const TYPE_SPEED_MS = 100;
const ERASE_SPEED_MS = 50;
const PAUSE_DURATION_MS = 2000;

const Hero: React.FC<HeroProps> = ({ onSectionChange }) => {
  const [displayText, setDisplayText] = useState('');
  const [titleIndex, setTitleIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  
  // --- Effects and Callbacks ---

  useEffect(() => {
    onSectionChange('home');
  }, [onSectionChange]);

  // Advanced typing effect with multiple titles
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentTitle = TITLES[titleIndex];

    if (isTyping) {
      const currentLength = displayText.length;
      if (currentLength < currentTitle.length) {
        timer = setTimeout(() => {
          setDisplayText(currentTitle.slice(0, currentLength + 1));
        }, TYPE_SPEED_MS);
      } else {
        timer = setTimeout(() => {
          setIsTyping(false);
        }, PAUSE_DURATION_MS);
      }
    } else {
      const currentLength = displayText.length;
      if (currentLength > 0) {
        timer = setTimeout(() => {
          setDisplayText(displayText.slice(0, currentLength - 1));
        }, ERASE_SPEED_MS);
      } else {
        setTitleIndex((prev) => (prev + 1) % TITLES.length);
        setIsTyping(true);
      }
    }

    return () => clearInterval(timer);
  }, [displayText, isTyping, titleIndex]);

  const scrollToAbout = useCallback(() => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // --- Render ---

  return (
    <section 
      id="home" 
      // INCREASED TOP GAP: Changed pt-32 sm:pt-40 to pt-48 sm:pt-60 
      // to create a larger vertical gap from the top edge.
      className="min-h-screen flex justify-center relative overflow-hidden bg-gray-900 pt-48 sm:pt-60 pb-20"
    >
      
      {/* Background Layer: GIF and gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"></div>
      <div 
        className="absolute inset-0 bg-[url('https://i.pinimg.com/originals/81/17/8b/81178b47a8598f0c81c4799f2cdd4057.gif')] bg-cover bg-center opacity-10"
      ></div>
      
      {/* Content Container: Centered horizontally only */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto"> 
        
        {/* Main Text Block */}
        <div className="mb-10 animate-fade-in-up">
          
          {/* H1: Name - ORIGINAL SIZES RETAINED */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 hover:from-blue-300 hover:to-purple-500 transition-colors duration-500">Dhanraj Singh</span>
          </h1>
          
          {/* Typing Effect Display - ORIGINAL SIZES RETAINED */}
          <div className="text-2xl sm:text-3xl lg:text-4xl text-gray-300 mb-6 h-12 flex items-center justify-center font-mono">
            <span className="cursor-blink border-r-4 border-blue-400/80 pr-2 transition-opacity duration-200">
              {displayText}
            </span>
          </div>
          
          {/* Tagline/Description - ORIGINAL SIZES RETAINED */}
          <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Passionate about creating exceptional digital experiences with clean, efficient code and innovative solutions.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-16">
          {socialLinks.map((social, index) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Link to my ${social.label} profile`}
              className="group p-4 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/30 transition-all duration-300 shadow-lg interactive transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-blue-400"
              style={{ animationDelay: `${index * 0.15}s` }} 
            >
              <social.icon className="w-6 h-6 text-white group-hover:text-blue-300 transition-colors duration-300" />
              <span className="sr-only">{social.label}</span>
            </a>
          ))}
        </div>

        {/* Scroll Down Button: Centered and ORIGINAL SIZES RETAINED */}
        <button
          onClick={scrollToAbout}
          aria-label="Scroll down to the About section"
          className="group flex flex-col items-center p-3 rounded-full hover:bg-white/10 transition-colors duration-300 animate-pulse interactive focus:outline-none focus:ring-4 focus:ring-blue-400 mx-auto"
        >
          <span className="text-gray-300 text-sm mb-1 group-hover:text-white transition-colors duration-300">
            Discover More
          </span>
          <ChevronDown className="w-7 h-7 text-blue-400 group-hover:text-blue-300 transition-transform duration-500 group-hover:translate-y-1" />
        </button>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-50 z-0">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-300 rounded-full animate-float opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;