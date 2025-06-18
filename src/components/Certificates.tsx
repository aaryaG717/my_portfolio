
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Award, ExternalLink } from 'lucide-react';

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
  // You can easily edit these certificates - add, remove, or modify any certificate
  const certificates: Certificate[] = [
    {
      id: 1,
      title: "React Developer Certification",
      issuer: "Meta",
      date: "2024",
      description: "Advanced React concepts including hooks, context, and performance optimization",
      skills: ["React", "JavaScript", "Hooks", "Context API"],
      certificateUrl: "https://example.com/certificate1",
      imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      title: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "2023",
      description: "Comprehensive course covering ES6, regular expressions, debugging, and data structures",
      skills: ["JavaScript", "ES6", "Algorithms", "Data Structures"],
      certificateUrl: "https://example.com/certificate2",
      imageUrl: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "2023",
      description: "HTML5, CSS3, Flexbox, CSS Grid, and responsive design principles",
      skills: ["HTML5", "CSS3", "Flexbox", "CSS Grid", "Responsive Design"],
      certificateUrl: "https://example.com/certificate3",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Git & GitHub Mastery",
      issuer: "Udemy",
      date: "2023",
      description: "Version control, branching strategies, and collaborative development workflows",
      skills: ["Git", "GitHub", "Version Control", "Collaboration"],
      certificateUrl: "https://example.com/certificate4",
      imageUrl: "https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?w=400&h=300&fit=crop"
    }
  ];

  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Section Header - Easy to edit */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Certificates
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Professional certifications and achievements that validate my expertise in frontend development
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {certificates.map((certificate) => (
            <Card key={certificate.id} className="group hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white dark:bg-gray-900 border-0 shadow-lg">
              {/* Certificate Image */}
              {certificate.imageUrl && (
                <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                  <img
                    src={certificate.imageUrl}
                    alt={certificate.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              )}
              
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {certificate.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400 font-semibold">
                      {certificate.issuer}
                    </CardDescription>
                  </div>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 ml-4">
                    <Calendar size={16} className="mr-1" />
                    {certificate.date}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  {certificate.description}
                </p>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {certificate.skills.map((skill, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>

                {/* Certificate Link */}
                {certificate.certificateUrl && (
                  <div className="flex items-center justify-between">
                    <a
                      href={certificate.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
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

        {/* Call to Action - Easy to edit */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-gray-100 dark:bg-gray-700 rounded-full">
            <Award className="text-blue-600 dark:text-blue-400 mr-2" size={20} />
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
