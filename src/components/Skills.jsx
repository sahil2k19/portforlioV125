import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['C++', 'Java', 'JavaScript', 'Python'],
      color: 'from-blue-500 to-purple-500'
    },
    {
      title: 'Frontend',
      skills: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'MVC Architecture'],
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'DevOps & Infrastructure',
      skills: ['AWS (EC2, S3)', 'Docker', 'CI/CD Pipelines'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Databases',
      skills: ['MongoDB', 'MySQL'],
      color: 'from-cyan-500 to-blue-500'
    },
    {
      title: 'Tools & Others',
      skills: ['Git', 'GitHub', 'Postman'],
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-dark-800/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise and tools I work with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-effect rounded-xl p-6 hover:shadow-2xl transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} mb-4 flex items-center justify-center`}>
                <span className="text-white font-bold text-xl">
                  {category.title.charAt(0)}
                </span>
              </div>
              
              <h3 className="text-xl font-semibold mb-4 text-white">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1 bg-dark-700 rounded-full text-sm text-gray-300 hover:text-white hover:bg-accent-500/20 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          <div className="text-center glass-effect rounded-xl p-6">
            <div className="text-4xl font-bold gradient-text mb-2">300+</div>
            <div className="text-gray-300">LeetCode Problems</div>
          </div>
          <div className="text-center glass-effect rounded-xl p-6">
            <div className="text-4xl font-bold gradient-text mb-2">100+</div>
            <div className="text-gray-300">Codeforces Problems</div>
          </div>
          <div className="text-center glass-effect rounded-xl p-6">
            <div className="text-4xl font-bold gradient-text mb-2">6+</div>
            <div className="text-gray-300">Production Apps</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
