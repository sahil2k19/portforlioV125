import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, TrendingUp } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Software Developer',
      company: 'InsideOut',
      location: 'Mysore, India',
      period: '07/2024 – Present',
      techStack: 'MERN Stack, Next.js, MySQL, MongoDB',
      projects: [
        {
          name: 'Promise Tracker',
          description: 'Built task management system (drag-and-drop, RBAC) using React DnD, Node.js, MongoDB. Implemented real-time updates via WebSockets; improved workflow speed by ~40%.',
          impact: '40% workflow improvement'
        },
        {
          name: 'Alumnify.in',
          description: 'Built a social-media-style alumni platform with posts, chat, and event modules. Onboarded 3+ institutions and achieved 500+ active users in the MVP phase.',
          impact: '500+ active users'
        }
      ]
    },
    {
      title: 'Software Developer',
      company: 'Govardhan Learning Cloud',
      location: 'New Delhi',
      period: '04/2023 – 06/2024',
      techStack: 'MERN Stack, MySQL, MongoDB',
      projects: [
        {
          name: 'Yuvamanthan.org',
          description: 'Developed gamification features and in-app social platform, boosting engagement by 35% with 10,000+ users. Refactored backend APIs for ~40% faster load times; collaborated with a 4-member team for G20 rollout.',
          impact: '35% engagement boost, 10k+ users'
        },
        {
          name: 'SafeInSchool.in',
          description: 'Built dashboards and launched 10+ safety courses for 1,500+ students and 300+ educators. Integrated MySQL + MongoDB and improved UI/UX, reducing bounce rate by ~25%.',
          impact: '1,500+ students, 300+ educators'
        }
      ]
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-4xl mx-5 text-gray-300 max-w-3xl py-4  mx-auto">
            My professional journey in software development
          </p>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-effect rounded-2xl p-8 hover:shadow-2xl transition-all duration-300"
            >
              {/* Company Header */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                  <h4 className="text-xl gradient-text font-semibold mb-2">{exp.company}</h4>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-300">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 lg:mt-0">
                  <div className="glass-effect px-4 py-2 rounded-lg">
                    <span className="text-sm text-gray-300">Tech Stack:</span>
                    <div className="text-accent-500 font-medium">{exp.techStack}</div>
                  </div>
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-6">
                {exp.projects.map((project, projectIndex) => (
                  <motion.div
                    key={projectIndex}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: projectIndex * 0.1 }}
                    className="border-l-4 border-accent-500 pl-6 py-2"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h5 className="text-lg font-semibold text-white">{project.name}</h5>
                      <div className="flex items-center gap-1 text-green-400 text-sm">
                        <TrendingUp size={16} />
                        <span>{project.impact}</span>
                      </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{project.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
