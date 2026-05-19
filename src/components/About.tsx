import React from "react";

const About: React.FC = () => {
  const milestones = [
    {
      year: "2023",
      title: "Frontend Foundations",
      description: "Began web development journey by learning HTML, CSS, and core JavaScript concepts.",
    },
    {
      year: "2023",
      title: "React Ecosystem",
      description: "Dived into React.js and explored component-driven architecture, hooks, and state management.",
    },
    {
      year: "2024",
      title: "Full-Stack Development",
      description: "Expanded into backend development with Django, integrated REST APIs, and worked with SQL databases.",
    },
    {
      year: "2024",
      title: "Real-World Projects",
      description: "Built responsive and dynamic web/mobile applications, showcasing skills through portfolio and freelance work.",
    },
  ];

  return (
    <section
      id="about"
      className="px-6 md:px-8 lg:px-12 py-24 md:py-32 texture-diagonal"
      style={{ background: '#FFFFFF' }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-16">
          <p
            className="mono-label mb-4"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            01 - About
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: '1',
              letterSpacing: '-0.03em',
            }}
          >
            About Me
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Bio column */}
          <div>
            <p
              className="mb-6"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.125rem',
                lineHeight: '1.7',
                color: '#000',
              }}
            >
              Passionate about crafting beautiful, functional experiences across web and
              mobile platforms. I approach every project as an intersection of engineering
              and design - where clean code meets considered aesthetics.
            </p>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                lineHeight: '1.7',
                color: '#525252',
              }}
            >
              Currently pursuing BSc (Hons) Computing at Itahari International College,
              I spend my time building full-stack applications, exploring new technologies,
              and turning complex problems into elegant solutions.
            </p>

            {/* Stats row */}
            <div
              className="mt-12 grid grid-cols-3"
              style={{ borderTop: '4px solid #000', paddingTop: '2rem' }}
            >
              {[
                { num: '5+', label: 'Projects' },
                { num: '10+', label: 'Certificates' },
                { num: '3+', label: 'Years' },
              ].map((stat) => (
                <div key={stat.label} style={{ borderRight: '1px solid #E5E5E5', paddingRight: '1rem' }}>
                  <p
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.5rem',
                      lineHeight: '1',
                      letterSpacing: '-0.03em',
                    }}
                  >
                    {stat.num}
                  </p>
                  <p className="mono-label mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline column */}
          <div>
            <p
              className="mono-label mb-8"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              My Journey
            </p>

            <div className="relative" style={{ paddingLeft: '2rem' }}>
              {/* Vertical line */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: '1px',
                  background: '#000',
                }}
              />

              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="relative mb-10"
                  style={{ paddingLeft: '1rem' }}
                >
                  {/* Square dot on timeline */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '-2rem',
                      top: '6px',
                      width: '9px',
                      height: '9px',
                      background: '#000',
                      flexShrink: 0,
                    }}
                  />

                  {/* Year label */}
                  <p
                    className="mb-2"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      letterSpacing: '0.1em',
                      color: '#525252',
                    }}
                  >
                    {milestone.year}
                  </p>

                  {/* Title */}
                  <h4
                    className="mb-2"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.25rem',
                      fontStyle: 'italic',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {milestone.title}
                  </h4>

                  {/* Description */}
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9375rem',
                      lineHeight: '1.6',
                      color: '#525252',
                    }}
                  >
                    {milestone.description}
                  </p>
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
