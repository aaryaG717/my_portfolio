import React, { useState, useEffect, useRef } from "react";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiPostman,
  SiDjango,
  SiGit,
  SiPostgresql,
  SiNodedotjs,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const technicalSkills = [
    { name: "HTML5", Icon: SiHtml5, color: "text-orange-500" },
    { name: "CSS3", Icon: SiCss3, color: "text-blue-500" },
    { name: "JavaScript", Icon: SiJavascript, color: "text-yellow-500" },
    { name: "React.js", Icon: SiReact, color: "text-cyan-500" },
    { name: "Node.js", Icon: SiNodedotjs, color: "text-green-700" },
    { name: "Django", Icon: SiDjango, color: "text-green-600" },
    { name: "Java", Icon: FaJava, color: "text-red-600" },
    { name: "Postman", Icon: SiPostman, color: "text-[#FF6C37]" },
    { name: "Git/GitHub", Icon: SiGit, color: "text-[#F05033]" },
    { name: "PostgreSQL", Icon: SiPostgresql, color: "text-indigo-600" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.3 }
    );
    sectionRef.current && observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto text-center pb-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-normal bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Skills & Technologies
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
          Technologies I work with on both frontend and backend
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          {technicalSkills.map((skill, index) => (
            <div
              key={skill.name}
              className={`flex flex-col items-center justify-center w-28 h-28 bg-white dark:bg-gray-800 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <skill.Icon className={`${skill.color} w-10 h-10`} />
              <p className="mt-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
