import React, { useState, useEffect, useRef } from "react";
import {
  SiHtml5, SiCss3, SiJavascript, SiReact, SiPostman,
  SiDjango, SiGit, SiPostgresql, SiNodedotjs,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const technicalSkills = [
    { name: "HTML5", Icon: SiHtml5 },
    { name: "CSS3", Icon: SiCss3 },
    { name: "JavaScript", Icon: SiJavascript },
    { name: "React.js", Icon: SiReact },
    { name: "Node.js", Icon: SiNodedotjs },
    { name: "Django", Icon: SiDjango },
    { name: "Java", Icon: FaJava },
    { name: "Postman", Icon: SiPostman },
    { name: "Git / GitHub", Icon: SiGit },
    { name: "PostgreSQL", Icon: SiPostgresql },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.2 }
    );
    sectionRef.current && observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="px-6 md:px-8 lg:px-12 py-24 md:py-32"
      style={{ background: '#F5F5F5' }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-16">
          <p
            className="mono-label mb-4"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            02 - Skills
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: '1',
              letterSpacing: '-0.03em',
            }}
          >
            Skills &amp; Technologies
          </h2>
          <p
            className="mt-4 max-w-lg"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              color: '#525252',
              lineHeight: '1.6',
            }}
          >
            Technologies I work with on both frontend and backend - each chosen deliberately for the problem at hand.
          </p>
        </div>

        {/* Skills grid — hover inversion */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
          style={{ border: '1px solid #000', borderRight: 'none', borderBottom: 'none' }}
        >
          {technicalSkills.map((skill, index) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              isVisible={isVisible}
              delay={index * 60}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface SkillCardProps {
  skill: { name: string; Icon: React.ComponentType<{ className?: string; size?: number }> };
  isVisible: boolean;
  delay: number;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill, isVisible, delay }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col items-center justify-center gap-3 p-8 cursor-default"
      style={{
        borderRight: '1px solid #000',
        borderBottom: '1px solid #000',
        background: hovered ? '#000' : '#F5F5F5',
        color: hovered ? '#fff' : '#000',
        transition: 'background 0.1s, color 0.1s',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(12px)',
        transitionProperty: isVisible ? 'background, color, opacity, transform' : 'none',
        transitionDuration: isVisible ? `0.1s, 0.1s, 0.4s, 0.4s` : '0s',
        transitionDelay: `0s, 0s, ${delay}ms, ${delay}ms`,
      }}
    >
      <skill.Icon
        className="w-9 h-9"
        style={{ filter: hovered ? 'brightness(10)' : 'grayscale(1) brightness(0)' }}
      />
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: hovered ? '#fff' : '#525252',
          textAlign: 'center',
          lineHeight: 1.2,
        }}
      >
        {skill.name}
      </p>
    </div>
  );
};

export default Skills;
