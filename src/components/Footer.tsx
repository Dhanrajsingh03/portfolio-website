import React from 'react';
import { Github, Linkedin, Mail, Heart, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">Dhanraj Singh</h3>
            <p className="text-gray-400 leading-relaxed">
              Full-Stack Developer passionate about creating exceptional digital experiences
              with clean code and innovative solutions.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Github, href: 'https://github.com/Dhanrajsingh03', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/dhanraj-kumar-490a6136a', label: 'LinkedIn' },
                { icon: Instagram, href: 'https://www.instagram.com/iam_perfect.03/', label: 'Instagram' }
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-800 rounded-lg text-gray-400 hover:text-white hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 interactive"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <div className="space-y-2">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Experience', href: '#experience' },
                { label: 'Projects', href: '#projects' },
                { label: 'Contact', href: '#contact' }
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-gray-400 hover:text-white transition-colors duration-300 interactive"
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById(link.href.substring(1));
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Get In Touch</h4>
            <div className="space-y-3">
              <div className="text-gray-400">
                <strong className="text-white">Email:</strong><br />
                <a href="mailto:dhanrajku7856@gmail.com" className="hover:text-blue-400">dhanrajku7856@gmail.com</a>
              </div>
              <div className="text-gray-400">
                <strong className="text-white">Location:</strong><br />
                Patna, Bihar, India
              </div>
              <div className="text-gray-400">
                <strong className="text-white">Available for:</strong><br />
                Freelance & Full-time opportunities
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Dhanraj Singh. All rights reserved.
            </div>
            <div className="flex items-center text-gray-400 text-sm">
              Developed by <Heart className="w-4 h-4 text-red-500 mx-2" /> Dhanraj Singh
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
