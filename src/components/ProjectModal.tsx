import React from 'react';
import { X, Github, ExternalLink, Calendar, Users, Code, Award } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
  featured: boolean;
  fullDescription?: string;
  duration?: string;
  team?: string;
  role?: string;
  challenges?: string[];
  achievements?: string[];
  gallery?: string[];
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  if (!isOpen || !project) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-slate-800 rounded-2xl overflow-hidden shadow-2xl animate-fade-in-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-700/80 backdrop-blur-sm rounded-full text-white hover:bg-slate-600 transition-colors duration-300"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[90vh]">
          {/* Hero Image */}
          <div className="relative h-64 md:h-80 overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-800 via-transparent to-transparent"></div>
            
            {/* Project Title Overlay */}
            <div className="absolute bottom-6 left-6 right-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                {project.title}
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-blue-600/80 backdrop-blur-sm text-white text-sm rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            {/* Project Info Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center p-4 bg-slate-700/50 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-400 mr-3" />
                <div>
                  <div className="text-sm text-gray-400">Duration</div>
                  <div className="text-white font-medium">{project.duration || '3 months'}</div>
                </div>
              </div>
              
              {/* <div className="flex items-center p-4 bg-slate-700/50 rounded-lg">
                <Users className="w-5 h-5 text-green-400 mr-3" />
                <div>
                  <div className="text-sm text-gray-400">Team Size</div>
                  <div className="text-white font-medium">{project.team || 'Solo Project'}</div>
                </div>
              </div> */}
              
              {/* <div className="flex items-center p-4 bg-slate-700/50 rounded-lg">
                <Code className="w-5 h-5 text-purple-400 mr-3" />
                <div>
                  <div className="text-sm text-gray-400">My Role</div>
                  <div className="text-white font-medium">{project.role || 'Full-Stack Developer'}</div>
                </div>
              </div> */}
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">Project Overview</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                {project.fullDescription || project.description}
              </p>
            </div>

            {/* Technologies */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">Technologies Used</h3>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-slate-700 text-gray-300 rounded-lg border border-slate-600 hover:border-blue-500/50 transition-colors duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Challenges & Solutions */}
            {project.challenges && (
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">Key Challenges</h3>
                <ul className="space-y-3">
                  {project.challenges.map((challenge, index) => (
                    <li key={index} className="flex items-start text-gray-300">
                      <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Achievements */}
            {/* {project.achievements && (
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Award className="w-6 h-6 text-yellow-400 mr-2" />
                  Key Achievements
                </h3>
                <ul className="space-y-3">
                  {project.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start text-gray-300">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            )} */}

            {/* Gallery */}
            {/* {project.gallery && (
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">Project Gallery</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.gallery.map((image, index) => (
                    <div key={index} className="relative overflow-hidden rounded-lg group">
                      <img
                        src={image}
                        alt={`${project.title} screenshot ${index + 1}`}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                    </div>
                  ))}
                </div>
              </div>
            )} */}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-700">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors duration-300 flex-1"
              >
                <Github className="w-5 h-5 mr-2" />
                View Source Code
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors duration-300 flex-1"
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                View Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;