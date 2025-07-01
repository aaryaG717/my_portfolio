import React, { useEffect, useState } from "react";
import { Github, Linkedin } from "lucide-react";

const Hero: React.FC = () => {
  const names = ["Aarya Ghimire", "आर्य घिमिरे"];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (typing) {
      if (displayedText.length < names[currentIndex].length) {
        timeout = setTimeout(() => {
          setDisplayedText(
            names[currentIndex].slice(0, displayedText.length + 1)
          );
        }, 100);
      } else {
        timeout = setTimeout(() => {
          setTyping(false);
        }, 2000);
      }
    } else {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
        }, 50);
      } else {
        setTyping(true);
        setCurrentIndex((prev) => (prev + 1) % names.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, typing]);

  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-32"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          {/* Profile Picture */}
          <div className="mb-8 flex justify-center">
            <div className="relative w-40 h-40">
              <div className="absolute inset-0 rounded-full p-1 bg-gradient-to-r from-blue-500 to-purple-600">
                <div className="w-full h-full rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                  <img
                    src="MyPic.jpg"
                    alt="Aarya Ghimire"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white dark:border-gray-900 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Typing Name Animation */}
          <h1 className="w-full max-w-4xl mx-auto break-words text-center font-bold mb-4 text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text animate-fade-in text-[clamp(2rem,6vw,4rem)]">
            {displayedText}
            <span className="border-r-2 border-blue-600 ml-1 animate-pulse"></span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-600 dark:text-gray-400 mb-6 animate-fade-in animation-delay-200">
            Fullstack Developer
          </h2>

          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in animation-delay-400">
            Turning ideas into responsive, functional, and scalable web/mobile
            applications – frontend to backend.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in animation-delay-600">
            <button
              onClick={scrollToProjects}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              View Projects
            </button>
            <button
              onClick={scrollToContact}
              className="px-8 py-4 border-2 border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300"
            >
              Contact Me
            </button>
          </div>

          <div className="flex justify-center space-x-6 animate-fade-in animation-delay-800">
            <a
              href="https://github.com/aarya-ghimire"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
            >
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
