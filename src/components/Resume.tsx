
import React from 'react';
import { FileText } from 'lucide-react';

const Resume: React.FC = () => {
  const handleDownload = () => {
    // This would typically trigger a download of your actual resume PDF
    console.log('Downloading resume...');
    // For demo purposes, we'll just show an alert
    alert('Resume download would start here. Please add your actual resume PDF to the public folder.');
  };

  return (
    <section id="resume" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Resume
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Download my complete resume or view my qualifications below
          </p>
        </div>

        {/* Download Button */}
        <div className="mb-12">
          <button
            onClick={handleDownload}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            <FileText className="mr-3" size={24} />
            Download Resume PDF
          </button>
        </div>

        {/* Resume Preview/Summary */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-left">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3"></div>
                Education
              </h3>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    BSc (Hons) Computing
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">London Metropolitian University</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">2023 - Present</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    High School
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">Suryodaya English School</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">2020 - 2023</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Secondary Level
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">Dreamland English School</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">2019 - 2020</p>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mr-3"></div>
                Experience
              </h3>
              <div className="space-y-4">
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Frontend Developer Intern
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">Tech Company Name</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">2024 - Present</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Developed responsive web applications using React.js and modern frontend technologies.
                  </p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Freelance Web Developer
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">Self-Employed</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">2023 - 2024</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Built custom websites for small businesses and personal projects.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Achievements */}
          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
              <div className="w-3 h-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mr-3"></div>
              Key Achievements
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <p className="text-gray-700 dark:text-gray-300">
                  Built 10+ responsive websites with 100% client satisfaction
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <p className="text-gray-700 dark:text-gray-300">
                  Contributed to 3 open-source projects on GitHub
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <p className="text-gray-700 dark:text-gray-300">
                  Achieved 95%+ performance scores on all projects
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <p className="text-gray-700 dark:text-gray-300">
                  Mastered modern frontend frameworks and tools
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
