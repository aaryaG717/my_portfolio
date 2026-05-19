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
          setDisplayedText(names[currentIndex].slice(0, displayedText.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => setTyping(false), 2500);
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

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center px-6 md:px-8 lg:px-12 pt-16 texture-lines"
      style={{ maxWidth: '100%', overflow: 'hidden' }}
    >
      <div className="max-w-6xl mx-auto w-full py-24 md:py-32">

        {/* Top rule with square accent */}
        <div className="flex items-center gap-4 mb-16">
          <div style={{ width: '80px', height: '8px', background: '#000' }} />
          <div style={{ width: '16px', height: '16px', border: '2px solid #000' }} />
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-[1fr_auto] gap-16 items-start">

          {/* Left — Text content */}
          <div>
            {/* Mono label */}
            <p
              className="mb-6 text-xs tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-mono)', color: '#525252' }}
            >
              Fullstack Developer
            </p>

            {/* Oversized display name */}
            <h1
              className="mb-8 leading-none tracking-tighter"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.8rem, 6.5vw, 7rem)',
                letterSpacing: '-0.04em',
                lineHeight: '1',
              }}
            >
              {displayedText}
              <span
                className="inline-block"
                style={{
                  width: '3px',
                  height: '0.85em',
                  background: '#000',
                  marginLeft: '4px',
                  verticalAlign: 'middle',
                  animation: 'blink 1s step-end infinite',
                }}
              />
            </h1>

            {/* Bio line */}
            <p
              className="mb-12 max-w-xl"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.125rem',
                lineHeight: '1.625',
                color: '#525252',
              }}
            >
              Turning ideas into responsive, functional, and scalable web &amp; mobile
              applications - frontend to backend.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={() => scrollToSection("projects")}
                className="btn-primary"
              >
                View Projects →
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="btn-outline"
              >
                Contact Me
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/aaryaG717"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs tracking-widest uppercase transition-colors duration-100 hover:opacity-60"
                style={{ fontFamily: 'var(--font-mono)', color: '#000' }}
                aria-label="GitHub profile"
              >
                <Github size={18} strokeWidth={1.5} />
                <span>GitHub</span>
              </a>
              <div style={{ width: '1px', height: '20px', background: '#E5E5E5' }} />
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs tracking-widest uppercase transition-colors duration-100 hover:opacity-60"
                style={{ fontFamily: 'var(--font-mono)', color: '#000' }}
                aria-label="LinkedIn profile"
              >
                <Linkedin size={18} strokeWidth={1.5} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right — Profile photo */}
          <div className="hidden lg:block">
            <div
              style={{
                width: '280px',
                height: '340px',
                border: '2px solid #000',
                overflow: 'hidden',
                position: 'relative',
                flexShrink: 0,
              }}
            >
              <img
                src="myimg.jpeg"
                alt="Aarya Ghimire"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'grayscale(0.2) contrast(1.05)',
                }}
              />
              {/* Corner decoration */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  right: '12px',
                  width: '32px',
                  height: '32px',
                  border: '2px solid #fff',
                  background: 'transparent',
                }}
              />
            </div>
            {/* Caption below photo */}
            <p
              className="mt-3 text-xs tracking-widest"
              style={{ fontFamily: 'var(--font-mono)', color: '#525252' }}
            >
              Based in Nepal · Available globally
            </p>
          </div>
        </div>

        {/* Mobile profile photo */}
        <div className="lg:hidden mt-12 flex justify-center">
          <div
            style={{
              width: '200px',
              height: '240px',
              border: '2px solid #000',
              overflow: 'hidden',
            }}
          >
            <img
              src="myimg.jpeg"
              alt="Aarya Ghimire"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'grayscale(0.2) contrast(1.05)',
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
