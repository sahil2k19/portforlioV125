import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Users, TrendingUp, Calendar } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Promise Tracker',
      description: 'Advanced task management system with drag-and-drop functionality, role-based access control, and real-time updates via WebSockets. Built for enterprise workflow optimization.',
      techStack: ['React.js', 'Node.js', 'MongoDB', 'WebSockets', 'React DnD'],
      features: [
        'Drag & Drop Task Management',
        'Role-Based Access Control (RBAC)',
        'Real-time Updates with WebSockets',
        'Advanced Analytics Dashboard'
      ],
      metrics: {
        users: 'Enterprise',
        improvement: '40% workflow speed',
        status: 'Production'
      },
      category: 'Enterprise Software',
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Alumnify.in',
      description: 'Social media platform for alumni networks featuring posts, real-time chat, event management, and institutional integration. Successfully onboarded multiple educational institutions.',
      techStack: ['MERN Stack', 'Next.js', 'Socket.io', 'MongoDB'],
      features: [
        'Social Media-style Feed',
        'Real-time Chat System',
        'Event Management',
        'Institutional Dashboard'
      ],
      metrics: {
        users: '500+ active users',
        institutions: '3+ institutions',
        status: 'MVP Live'
      },
      category: 'Social Platform',
      gradient: 'from-green-500 to-teal-600'
    },
    {
      title: 'Yuvamanthan.org',
      description: 'Educational platform with gamification features and social components. Developed for G20 initiative, significantly boosting user engagement and platform performance.',
      techStack: ['MERN Stack', 'MySQL', 'Gamification APIs'],
      features: [
        'Gamification System',
        'Social Learning Platform',
        'Progress Tracking',
        'G20 Integration'
      ],
      metrics: {
        users: '10,000+ users',
        engagement: '35% increase',
        performance: '40% faster APIs'
      },
      category: 'Educational Platform',
      gradient: 'from-orange-500 to-red-600'
    },
    {
      title: 'SafeInSchool.in',
      description: 'Comprehensive safety education platform with interactive dashboards, course management, and progress tracking for students and educators.',
      techStack: ['MERN Stack', 'MySQL', 'MongoDB', 'Dashboard UI'],
      features: [
        'Interactive Dashboards',
        '10+ Safety Courses',
        'Progress Analytics',
        'Educator Tools'
      ],
      metrics: {
        students: '1,500+ students',
        educators: '300+ educators',
        bounce: '25% reduction'
      },
      category: 'Educational Safety',
      gradient: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A showcase of impactful applications I've built and deployed in production
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-effect rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 group"
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-1 bg-accent-500/20 text-accent-400 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-accent-400 transition-colors">
                    {project.title}
                  </h3>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${project.gradient} flex items-center justify-center`}>
                  <ExternalLink size={20} className="text-white" />
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-400 mb-3">TECH STACK</h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-dark-700 text-gray-300 text-sm rounded-full border border-gray-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-400 mb-3">KEY FEATURES</h4>
                <ul className="space-y-2">
                  {project.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-gray-300 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent-500 rounded-full flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metrics */}
              <div className="border-t border-gray-600 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-accent-400 font-semibold text-sm capitalize">
                        {key === 'users' ? 'Users' : key === 'institutions' ? 'Institutions' : 
                         key === 'improvement' ? 'Improvement' : key === 'engagement' ? 'Engagement' :
                         key === 'performance' ? 'Performance' : key === 'students' ? 'Students' :
                         key === 'educators' ? 'Educators' : key === 'bounce' ? 'Bounce Rate' : 'Status'}
                      </div>
                      <div className="text-white text-xs">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="glass-effect rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Want to see more?
            </h3>
            <p className="text-gray-300 mb-6">
              Check out my GitHub for more projects and open-source contributions
            </p>
            <motion.a
              href="https://github.com/sahil2k19"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gray-700 to-gray-900 text-white px-8 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300"
            >
              <Github size={20} />
              View GitHub Profile
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
