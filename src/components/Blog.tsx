import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';

const Blog: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const blogPosts = [
    {
      title: 'Building Scalable React Applications with TypeScript',
      excerpt: 'Learn best practices for structuring large React applications with TypeScript, including advanced patterns and performance optimization techniques.',
      image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg',
      date: '2024-01-15',
      readTime: '8 min read',
      tags: ['React', 'TypeScript', 'Performance'],
      featured: true
    },
    {
      title: 'Modern CSS Techniques for Better User Interfaces',
      excerpt: 'Explore cutting-edge CSS features like Container Queries, CSS Grid subgrid, and modern layout techniques that enhance user experience.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg',
      date: '2024-01-10',
      readTime: '6 min read',
      tags: ['CSS', 'UI/UX', 'Web Design'],
      featured: true
    },
    {
      title: 'API Design Best Practices for Modern Web Applications',
      excerpt: 'Comprehensive guide to designing RESTful APIs and GraphQL endpoints that are maintainable, secure, and developer-friendly.',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
      date: '2024-01-05',
      readTime: '10 min read',
      tags: ['API', 'Backend', 'Architecture'],
      featured: false
    },
    {
      title: 'Optimizing Web Performance: A Complete Guide',
      excerpt: 'Deep dive into web performance optimization strategies, from code splitting to image optimization and caching strategies.',
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg',
      date: '2023-12-28',
      readTime: '12 min read',
      tags: ['Performance', 'Optimization', 'Web Development'],
      featured: false
    }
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section
      id="blog"
      ref={sectionRef}
      className="py-20 bg-slate-800 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 to-blue-900/10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Articles</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Insights, tutorials, and thoughts on web development, technology trends, and best practices
          </p>
        </div>

        {/* Featured Posts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {blogPosts.filter(post => post.featured).map((post, index) => (
            <article
              key={post.title}
              className={`group bg-slate-700/30 rounded-2xl overflow-hidden border border-slate-600 hover:border-purple-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-4'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
                
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-purple-600/80 backdrop-blur-sm text-white text-sm rounded-full">
                    Featured
                  </span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center text-gray-400 text-sm mb-4 space-x-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {formatDate(post.date)}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300">
                  {post.title}
                </h3>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center px-3 py-1 text-sm bg-purple-600/20 text-purple-300 rounded-full border border-purple-600/30"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="flex items-center text-purple-400 hover:text-white transition-colors duration-300 group-hover:translate-x-2 transform">
                  Read More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Other Posts */}
        <div>
          <h3 className="text-3xl font-bold text-white text-center mb-12">More Articles</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.filter(post => !post.featured).map((post, index) => (
              <article
                key={post.title}
                className={`group bg-slate-700/30 rounded-xl overflow-hidden border border-slate-600 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 ${
                  isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-4'
                }`}
                style={{ animationDelay: `${(index + 2) * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                </div>

                <div className="p-6">
                  <div className="flex items-center text-gray-400 text-sm mb-3 space-x-3">
                    <div className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {formatDate(post.date)}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {post.readTime}
                    </div>
                  </div>

                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                    {post.title}
                  </h4>

                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-blue-600/20 text-blue-300 rounded border border-blue-600/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="flex items-center text-blue-400 hover:text-white transition-colors duration-300 text-sm">
                    Read More
                    <ArrowRight className="w-3 h-3 ml-2" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;