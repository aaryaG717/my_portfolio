import React, { useState } from "react";
import { ExternalLink, Award } from "lucide-react";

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
    title: "Django Certificate Geeks for Geeks",
    issuer: "Geeks for Geeks",
    certificateUrl: "https://drive.google.com/file/d/1nU8u0E9jiwJYZEjQT5rfSs-6X9sdYxKj/view?usp=sharing",
    imageUrl: "/Django Certificate GFG.png",
  },
  {
    id: 4,
    title: "AWS Data Engineering",
    issuer: "AWS",
    certificateUrl: "https://drive.google.com/file/d/1mvuSnmjlY5ZViLTl9BVF7PK5k42Yskfb/view?usp=sharing",
    imageUrl: "/Data Engineering.png",
  },
  {
    id: 5,
    title: "Cloud Foundations",
    issuer: "AWS",
    certificateUrl: "https://drive.google.com/file/d/1qGbS6VYe0rx3ljHGR68_wZ59p_0Ozc5N/view?usp=sharing",
    imageUrl: "/Cloud Foundation.png",
  },
  {
    id: 6,
    title: "ML Foundations",
    issuer: "AWS",
    certificateUrl: "https://drive.google.com/file/d/16W1iZySahlK0AnmlJizaPiJhyh7YQN9n/view?usp=sharing",
    imageUrl: "/ML Foundation.png",
  },
  {
    id: 7,
    title: "ML for NLP",
    issuer: "AWS",
    certificateUrl: "https://drive.google.com/file/d/1Sx83sOZrtNMTpiYf2k510lXopBa4OgBF/view?usp=sharing",
    imageUrl: "/ML for NLP.png",
  },
];

const Certificates: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleCertificates = showAll
    ? certificates
    : window.innerWidth < 640
    ? certificates.slice(0, 4)
    : certificates.slice(0, 6);

  return (
    <section
      id="certificates"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Certificates
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Tap or hover to view certificate details and validate achievements.
          </p>
        </div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {visibleCertificates.map((cert) => (
            <div
              key={cert.id}
              className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-xl transform transition duration-300 bg-white dark:bg-gray-900"
            >
              <img
                src={cert.imageUrl}
                alt={cert.title}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/70 dark:bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-300 mb-2">{cert.issuer}</p>
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 text-sm font-medium bg-white text-blue-600 rounded-lg hover:bg-blue-100 transition"
                  >
                    <Award size={16} className="mr-1" />
                    View Certificate
                    <ExternalLink size={14} className="ml-2" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All / See Less Button */}
        <div className="text-center mt-10">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium hover:scale-105 transition-all duration-300"
          >
            {showAll ? "See Less" : "See All Certificates"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
