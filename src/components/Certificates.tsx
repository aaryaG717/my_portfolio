import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Award, ExternalLink } from "lucide-react";

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  description: string;
  skills: string[];
  certificateUrl?: string;
  imageUrl?: string;
}

const Certificates: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  const certificates: Certificate[] = [
    {
      id: 1,
      title: "JavaScript Workshop Certificate",
      issuer: "Code IT",
      date: "2024",
      description: "",
      skills: ["JavaScript", "ES6+", "DOM Manipulation", "Async/Await", "Problem Solving"],
      certificateUrl: "https://drive.google.com/file/d/1Kq4eZx0eWpMSicgaWkqIWFuLsW3lGHn8/view?usp=sharing",
      imageUrl: "/JS Certificate PNG.png",
    },
    {
      id: 2,
      title: "Django Certificate",
      issuer: "Udemy",
      date: "2024",
      description: "",
      skills: ["Django", "Python", "Django REST Framework", "CRUD Operations", "Authentication", "API Development"],
      certificateUrl: "https://drive.google.com/file/d/1KMjsi65_QBPveyjLOBI4rWGttBxwiZQo/view?usp=sharing",
      imageUrl: "/Django Certificate PNG.png",
    },
    {
      id: 3,
      title: "AWS Academy Data Engineering",
      issuer: "AWS",
      date: "2024",
      description: "",
      skills: ["AWS S3", "AWS Glue", "AWS Redshift", "ETL Pipelines", "Data Lake", "Athena", "Data Transformation", "Cloud Data Engineering"],
      certificateUrl: "https://drive.google.com/file/d/1mvuSnmjlY5ZViLTl9BVF7PK5k42Yskfb/view?usp=sharing",
      imageUrl: "/Data Engineering.png",
    },
    {
      id: 4,
      title: "AWS Academy Cloud Foundations",
      issuer: "AWS",
      date: "2024",
      description: "",
      skills: ["AWS Cloud Concepts", "Compute & Storage", "Networking", "Security & IAM", "Cloud Architecture", "Databases", "AWS Global Infrastructure"],
      certificateUrl: "https://drive.google.com/file/d/1qGbS6VYe0rx3ljHGR68_wZ59p_0Ozc5N/view?usp=sharing",
      imageUrl: "/Cloud Foundation.png",
    },
    {
      id: 5,
      title: "AWS Academy Machine Learning Foundations",
      issuer: "AWS",
      date: "2024",
      description: "",
      skills: ["Machine Learning", "Supervised & Unsupervised Learning", "AWS SageMaker", "Model Evaluation", "Data Preparation", "Jupyter Notebooks", "AI/ML on AWS"],
      certificateUrl: "https://drive.google.com/file/d/16W1iZySahlK0AnmlJizaPiJhyh7YQN9n/view?usp=sharing",
      imageUrl: "/ML Foundation.png",
    },
    {
      id: 6,
      title: "AWS Academy Machine Learning for Natural Language Processing",
      issuer: "AWS",
      date: "2024",
      description: "",
      skills: ["AWS Cloud Best Practices", "Build a Solution Using Machine Learning", "Introduction to Natural Language Processing", "Machine Learning"],
      certificateUrl: "https://drive.google.com/file/d/1Sx83sOZrtNMTpiYf2k510lXopBa4OgBF/view?usp=sharing",
      imageUrl: "/ML for NLP.png",
    },
  ];

  const visibleCertificates = showAll ? certificates : certificates.slice(0, 4);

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
            Professional certifications and achievements that validate my
            expertise in Fullstack development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleCertificates.map((certificate) => (
            <Card
              key={certificate.id}
              className="group hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white dark:bg-gray-900 border-0 shadow-lg"
            >
              {certificate.imageUrl && (
                <div className="aspect-video w-full overflow-hidden rounded-t-lg max-h-56">
                  <img
                    src={certificate.imageUrl}
                    alt={certificate.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              )}
              <CardHeader className="pb-1 pt-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white mb-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {certificate.title}
                    </CardTitle>
                    <p className="text-gray-600 dark:text-gray-400 font-medium text-sm">
                      {certificate.issuer}
                    </p>
                  </div>
                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 ml-4">
                    <Calendar size={14} className="mr-1" />
                    {certificate.date}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0 pb-3">
                <div className="flex flex-wrap gap-1.5">
                  {certificate.skills.map((skill, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800 text-xs px-2 py-0.5"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>

                {certificate.certificateUrl && (
                  <div className="flex items-center justify-end mt-3">
                    <a
                      href={certificate.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm"
                    >
                      <Award size={16} className="mr-2" />
                      View Certificate
                      <ExternalLink size={14} className="ml-2" />
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* See More Button */}
        {!showAll && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium hover:scale-105 transition-all duration-300"
            >
              See All Certificates
            </button>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-gray-100 dark:bg-gray-700 rounded-full">
            <Award
              className="text-blue-600 dark:text-blue-400 mr-2"
              size={30}
            />
            <span className="text-gray-700 dark:text-gray-300 font-medium">
              Continuously learning and expanding my skillset
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
