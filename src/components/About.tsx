
import React from 'react';

const About: React.FC = () => {
  const milestones = [
    {
      year: '2023',
      title: 'Started Frontend Journey',
      description: 'Began learning HTML, CSS, and JavaScript fundamentals'
    },
    {
      year: '2023',
      title: 'React Mastery',
      description: 'Dove deep into React.js and modern JavaScript frameworks'
    },
    {
      year: '2024',
      title: 'Professional Projects',
      description: 'Started building real-world applications and portfolio projects'
    },
    {
      year: '2024',
      title: 'Full-Stack Learning',
      description: 'Expanding knowledge to include backend technologies and databases'
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Passionate about creating beautiful, functional web experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Bio Section */}
          <div className="space-y-6">
            <div className="prose prose-lg dark:prose-invert">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Hello! I'm Aarya, a passionate Frontend Developer with a keen eye for detail and a love for creating 
                seamless user experiences. My journey in web development started with curiosity about how websites 
                work and has evolved into a deep passion for building responsive, accessible, and beautiful web applications.
              </p>
              
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                I specialize in modern frontend technologies including React.js, TypeScript, and Tailwind CSS. 
                I believe in writing clean, maintainable code and staying up-to-date with the latest industry trends 
                and best practices. When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, or learning about design principles.
              </p>

              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                My goal is to bridge the gap between design and development, creating digital experiences that are 
                not only visually appealing but also performant and user-friendly.
              </p>
            </div>
          </div>

          {/* Timeline Section */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">My Journey</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>
              
              {milestones.map((milestone, index) => (
                <div key={index} className="relative flex items-start mb-8">
                  {/* Timeline dot */}
                  <div className="absolute left-2 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white dark:border-gray-900"></div>
                  
                  {/* Content */}
                  <div className="ml-12">
                    <div className="flex items-center mb-2">
                      <span className="px-3 py-1 text-sm font-semibold bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full">
                        {milestone.year}
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {milestone.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
