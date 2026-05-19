import React, { useState } from "react";
import { ExternalLink } from "lucide-react";

const certificates = [
  {
    id: 1,
    title: "JavaScript Workshop",
    issuer: "Code IT",
    certificateUrl: "https://drive.google.com/file/d/1Kq4eZx0eWpMSicgaWkqIWFuLsW3lGHn8/view?usp=sharing",
    imageUrl: "/JS Certificate PNG.png",
  },
  {
    id: 2,
    title: "Django Certificate",
    issuer: "Udemy",
    certificateUrl: "https://drive.google.com/file/d/1KMjsi65_QBPveyjLOBI4rWGttBxwiZQo/view?usp=sharing",
    imageUrl: "/Django Certificate PNG.png",
  },
  {
    id: 3,
    title: "Django - Geeks for Geeks",
    issuer: "Geeks for Geeks",
    certificateUrl: "https://drive.google.com/file/d/1nU8u0E9jiwJYZEjQT5rfSs-6X9sdYxKj/view?usp=sharing",
    imageUrl: "/Django Certificate GFG.png",
  },
  {
    id: 4,
    title: "AWS Data Engineering",
    issuer: "Amazon Web Services",
    certificateUrl: "https://drive.google.com/file/d/1mvuSnmjlY5ZViLTl9BVF7PK5k42Yskfb/view?usp=sharing",
    imageUrl: "/Data Engineering.png",
  },
  {
    id: 5,
    title: "Cloud Foundations",
    issuer: "Amazon Web Services",
    certificateUrl: "https://drive.google.com/file/d/1qGbS6VYe0rx3ljHGR68_wZ59p_0Ozc5N/view?usp=sharing",
    imageUrl: "/Cloud Foundation.png",
  },
  {
    id: 6,
    title: "ML Foundations",
    issuer: "Amazon Web Services",
    certificateUrl: "https://drive.google.com/file/d/16W1iZySahlK0AnmlJizaPiJhyh7YQN9n/view?usp=sharing",
    imageUrl: "/ML Foundation.png",
  },
  {
    id: 7,
    title: "ML for NLP",
    issuer: "Amazon Web Services",
    certificateUrl: "https://drive.google.com/file/d/1Sx83sOZrtNMTpiYf2k510lXopBa4OgBF/view?usp=sharing",
    imageUrl: "/ML for NLP.png",
  },
];

const CertCard: React.FC<{ cert: typeof certificates[0] }> = ({ cert }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={cert.certificateUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block relative group overflow-hidden"
      style={{
        border: hovered ? '3px solid #000' : '2px solid #000',
        transition: 'border 0.1s',
        textDecoration: 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`View ${cert.title} certificate`}
    >
      {/* Image */}
      <div style={{ overflow: 'hidden', height: '200px' }}>
        <img
          src={cert.imageUrl}
          alt={cert.title}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            display: 'block',
            filter: hovered ? 'grayscale(0)' : 'grayscale(0.6)',
            transform: hovered ? 'scale(1.04)' : 'scale(1)',
            transition: 'filter 0.3s, transform 0.3s',
          }}
        />
      </div>

      {/* Overlay on hover */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.85)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '1.25rem',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.1s',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1rem',
            fontStyle: 'italic',
            color: '#fff',
            marginBottom: '0.25rem',
          }}
        >
          {cert.title}
        </p>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#ccc',
            marginBottom: '0.75rem',
          }}
        >
          {cert.issuer}
        </p>
        <span
          className="inline-flex items-center gap-2 btn-primary"
          style={{ padding: '0.5rem 1rem', fontSize: '0.65rem', width: 'fit-content' }}
        >
          <ExternalLink size={12} strokeWidth={1.5} />
          View Certificate
        </span>
      </div>

      {/* Bottom label (always visible) */}
      <div style={{ padding: '0.75rem', borderTop: '1px solid #E5E5E5' }}>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#525252',
          }}
        >
          {cert.issuer}
        </p>
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.9rem',
            marginTop: '0.125rem',
          }}
        >
          {cert.title}
        </p>
      </div>
    </a>
  );
};

const Certificates: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleCertificates = showAll
    ? certificates
    : certificates.slice(0, 6);

  return (
    <section
      id="certificates"
      className="px-6 md:px-8 lg:px-12 py-24 md:py-32"
      style={{ background: '#F5F5F5' }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-16">
          <p className="mono-label mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
            04 - Credentials
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: '1',
              letterSpacing: '-0.03em',
            }}
          >
            Certificates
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
            Tap or hover to view certificate details and validate achievements.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {visibleCertificates.map((cert) => (
            <CertCard key={cert.id} cert={cert} />
          ))}
        </div>

        {/* Toggle button */}
        {certificates.length > 6 && (
          <div className="mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="btn-outline"
            >
              {showAll ? "Show Less" : `See All ${certificates.length} Certificates →`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certificates;
