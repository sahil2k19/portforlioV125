import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Zap, Users, Trophy } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code2 size={24} />,
      title: '2+ Years Experience',
      description: 'Full-stack development with MERN Stack & Next.js'
    },
    {
      icon: <Trophy size={24} />,
      title: '400+ Problems Solved',
      description: 'LeetCode & Codeforces competitive programming'
    },
    {
      icon: <Users size={24} />,
      title: '10K+ Users Impacted',
      description: 'Built production apps serving thousands of users'
    },
    {
      icon: <Zap size={24} />,
      title: '6+ Production Apps',
      description: 'Successfully deployed and maintained web applications'
    }
  ];

  return (
    <section id="about" className="py-10 bg-dark-800/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Passionate software developer with expertise in modern web technologies
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Personal Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6 mx-4 my-3">
              <h3 className="text-2xl font-semibold text-white mb-4">
                My Journey
              </h3>
              <p className="text-gray-300 leading-relaxed">
                I'm a dedicated <span className="text-accent-500">Full-Stack Developer</span> from New Delhi with over 2 years of experience building scalable web applications. My expertise spans the entire MERN stack, with additional proficiency in Next.js, MySQL, and modern deployment practices.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Currently working at <span className="text-accent-500">InsideOut</span> in Mysore, where I've built impactful projects like Promise Tracker and Alumnify.in, serving thousands of users. Previously, I contributed to educational platforms at Govardhan Learning Cloud, enhancing user engagement and system performance.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Beyond professional work, I'm passionate about <span className="text-accent-500">competitive programming</span> and continuously improving my problem-solving skills. I've solved 300+ LeetCode problems and 100+ Codeforces challenges.
              </p>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block"
              >
                <a
                  href="mailto:sahilgagan227@gmail.com"
                  className="bg-gradient-to-r from-accent-500 to-purple-500 text-white px-8 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300"
                >
                  Let's Work Together
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-effect rounded-xl p-6 text-center hover:shadow-xl transition-all duration-300"
              >
                <div className="text-accent-500 mb-3 flex justify-center">
                  {item.icon}
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 glass-effect rounded-xl p-8"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">Education</h3>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-medium text-accent-500">
                Bachelor of Computer Applications (BCA)
              </h4>
              <p className="text-gray-300">Indira Gandhi National Open University</p>
              <p className="text-sm text-gray-400">New Delhi, India</p>
            </div>
            <div className="text-right">
              <span className="glass-effect px-4 py-2 rounded-lg text-sm text-gray-300">
                2021 – 2024
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
