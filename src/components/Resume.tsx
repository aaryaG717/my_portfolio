import React from 'react';
import { FileText } from 'lucide-react';

const Resume: React.FC = () => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Aarya Ghimire CV.pdf';
    link.download = 'Aarya_Ghimire_CV.pdf';
    link.click();
  };

  const education = [
    {
      degree: 'BSc (Hons) Computing',
      institution: 'Itahari International College',
      period: '2023 - Present',
    },
    {
      degree: 'High School',
      institution: 'Suryodaya English School',
      period: '2020 - 2023',
    },
    {
      degree: 'Secondary Level',
      institution: 'Dreamland English School',
      period: '2019 - 2020',
    },
  ];

  return (
    <section id="resume" className="px-6 md:px-8 lg:px-12 py-24 md:py-32 texture-lines">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-16">
          <p className="mono-label mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
            05 - Résumé
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: '1',
              letterSpacing: '-0.03em',
            }}
          >
            Resume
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
            Download my complete resume or view my qualifications below.
          </p>
        </div>

        {/* Download button */}
        <div className="mb-16">
          <button onClick={handleDownload} className="btn-primary">
            <FileText size={16} strokeWidth={1.5} />
            Download CV - PDF 
          </button>
        </div>

        {/* Education */}
        <div style={{ border: '1px solid #000' }}>

          {/* Education header */}
          <div
            style={{
              padding: '1.5rem 2rem',
              borderBottom: '2px solid #000',
              background: '#000',
              color: '#fff',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#aaa',
              }}
            >
              Academic
            </p>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                letterSpacing: '-0.02em',
                marginTop: '0.25rem',
              }}
            >
              Education
            </h3>
          </div>

          {/* Education rows */}
          {education.map((edu, idx) => (
            <div
              key={idx}
              style={{
                padding: '1.5rem 2rem',
                borderBottom: idx < education.length - 1 ? '1px solid #E5E5E5' : 'none',
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '1rem',
                alignItems: 'start',
              }}
            >
              <div>
                <h4
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.125rem',
                    letterSpacing: '-0.01em',
                    marginBottom: '0.25rem',
                  }}
                >
                  {edu.degree}
                </h4>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.9375rem',
                    color: '#525252',
                  }}
                >
                  {edu.institution}
                </p>
              </div>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.08em',
                  color: '#525252',
                  textAlign: 'right',
                  whiteSpace: 'nowrap',
                  marginTop: '0.25rem',
                }}
              >
                {edu.period}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resume;
