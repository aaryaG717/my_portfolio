import React, { useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';

const Projects: React.FC = () => {
const projects = [
  {
    number: '01',
    title: 'NepWears',
    subtitle: 'Multi-Vendor E-commerce Platform',
    description: 'A full-featured multi-vendor e-commerce platform built with the MERN stack and Next.js — includes secure authentication, vendor management, product listings, shopping cart functionality, and seamless Khalti payment integration for online transactions.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    technologies: ['Next.js', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Khalti Payment Gateway', 'Tailwind CSS'],
    liveDemo: 'https://nepwears.vercel.app/',
    github: 'https://github.com/aaryaG717/NepWears.git',
  },

  {
    number: '02',
    title: 'HamroTurf',
    subtitle: 'Futsal Slot Booking Mobile App',
    description: 'A modern futsal slot booking mobile application built using the MERN stack with React Native — allows users to book turf slots, receive push notifications, and participate in a unique challenge system where players can create and accept match challenges.',
    image: 'https://plus.unsplash.com/premium_photo-1779636968974-213b6243fa52?q=80&w=1175&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    technologies: ['React Native', 'Node.js', 'Express.js', 'MongoDB', 'Push Notifications', 'JWT Authentication'],
    liveDemo: '',
    github: 'https://github.com/aaryaG717/aaryaghimire-HamroTurf.git',
  },

  {
    number: '03',
    title: 'ContactEase',
    subtitle: 'Contact Management App',
    description: 'A sleek mobile app to manage your contacts with ease — features include adding, editing, and deleting contacts, built with modern React Native tools.',
    image: 'https://plus.unsplash.com/premium_photo-1731184060491-4af85aded16e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z2lybCUyMGNhbGxpbmclMjBpbiUyMG1vYmlsZSUyMHBob25lfGVufDB8fDB8fHww',
    technologies: ['React Native', 'Expo', 'TypeScript', 'React Hook Form', 'React Navigation'],
    liveDemo: 'https://drive.google.com/file/d/1Dfws1sgRLPMXzAAy7GFc0jkiSWTNb9cx/view?usp=sharing',
    github: 'https://github.com/aaryaG717/ContactEase.git',
  },

  {
    number: '04',
    title: 'Notorica',
    subtitle: 'Note Management App — Team Project',
    description: 'A simple and elegant note-taking app that lets users create, style, and manage notes with ease — supports rich features like clipboard access and local date formatting.',
    image: 'https://images.unsplash.com/photo-1599950755346-a3e58f84ca63?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGFraW5nJTIwbm90ZSUyMGluJTIwbW9iaWxlfGVufDB8fDB8fHww',
    technologies: ['React Native', 'Expo', 'TypeScript', 'React Navigation', 'Async Storage', 'Nepali Date'],
    liveDemo: 'https://drive.google.com/file/d/1DpP6QI7emFvnNnR0CKP3cRpaJrIqAo1M/view?usp=sharing',
    github: 'https://github.com/aaryaG717/Notorica.git',
  },

  {
    number: '05',
    title: 'Portfolio',
    subtitle: 'Personal Portfolio Website',
    description: 'A modern, responsive portfolio website showcasing projects and skills with smooth animations and editorial design.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9ydGZvbGlvfGVufDB8fDB8fHww',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'],
    liveDemo: 'https://aaryaghimire.com.np/',
    github: 'https://github.com/aaryaG717/aarya-ghiimre-portfolio-showcase.git',
  },
  ];

  return (
    <section id="projects" className="px-6 md:px-8 lg:px-12 py-24 md:py-32 texture-grid">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-16">
          <p className="mono-label mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
            03 - Work
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: '1',
              letterSpacing: '-0.03em',
            }}
          >
            Featured Projects
          </h2>
        </div>

        {/* Projects — stacked editorial layout */}
        <div>
          {projects.map((project, idx) => (
            <ProjectCard key={project.number} project={project} isLast={idx === projects.length - 1} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-16 pt-8" style={{ borderTop: '1px solid #E5E5E5' }}>
          <a
            href="https://github.com/aaryaG717"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-3"
          >
            <Github size={16} strokeWidth={1.5} />
            View All Projects on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
};

interface Project {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  technologies: string[];
  liveDemo: string;
  github: string;
}

const ProjectCard: React.FC<{ project: Project; isLast: boolean }> = ({ project, isLast }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group"
      style={{ borderTop: '1px solid #E5E5E5', paddingTop: '2rem', paddingBottom: '2rem', borderBottom: isLast ? '1px solid #E5E5E5' : 'none' }}
    >
      <div className="grid md:grid-cols-[1fr_360px] gap-8 items-start">

        {/* Content */}
        <div>
          {/* Number + title */}
          <div className="flex items-baseline gap-4 mb-4">
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: '#525252',
                letterSpacing: '0.08em',
              }}
            >
              {project.number}
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                lineHeight: '1',
                letterSpacing: '-0.02em',
              }}
            >
              {project.title}
            </h3>
          </div>

          {/* Subtitle */}
          <p
            className="mb-4"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#525252',
            }}
          >
            {project.subtitle}
          </p>

          {/* Description */}
          <p
            className="mb-6 max-w-lg"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              lineHeight: '1.65',
              color: '#525252',
            }}
          >
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  border: '1px solid #000',
                  padding: '0.25rem 0.5rem',
                  color: '#000',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#000',
                borderBottom: '1px solid #000',
                paddingBottom: '1px',
                textDecoration: 'none',
              }}
            >
              <ExternalLink size={14} strokeWidth={1.5} />
              View Project
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#525252',
                textDecoration: 'none',
              }}
            >
              <Github size={14} strokeWidth={1.5} />
              Source
            </a>
          </div>
        </div>

        {/* Image */}
        <div
          className="group/img"
          style={{
            border: hovered ? '4px solid #000' : '2px solid #000',
            overflow: 'hidden',
            transition: 'border 0.1s',
            cursor: 'pointer',
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <img
            src={project.image}
            alt={project.title}
            style={{
              width: '100%',
              height: '220px',
              objectFit: 'cover',
              display: 'block',
              filter: hovered ? 'grayscale(0) contrast(1.05)' : 'grayscale(1)',
              transform: hovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'filter 0.3s, transform 0.3s',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Projects;
