import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { portfolioThemes, mockPortfolioData } from '../data/mock';
import { 
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Github,
  Twitter,
  Download,
  Share2,
  Edit3,
  Star,
  Calendar,
  ExternalLink
} from 'lucide-react';

const PortfolioPreview = () => {
  const { portfolioId } = useParams();
  const { user } = useAuth();
  const [portfolioData] = useState(mockPortfolioData);
  const [selectedTheme, setSelectedTheme] = useState(null);

  useEffect(() => {
    if (user?.portfolio?.themeId) {
      const theme = portfolioThemes.find(t => t.id === user.portfolio.themeId);
      setSelectedTheme(theme);
    } else {
      // Default to first theme for preview
      setSelectedTheme(portfolioThemes[0]);
    }
  }, [user]);

  if (!selectedTheme) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Loading preview...</h2>
        </div>
      </div>
    );
  }

  // Theme-based styling
  const themeStyles = {
    primary: selectedTheme.color,
    accent: selectedTheme.accent,
    textPrimary: '#1F2937',
    textSecondary: '#6B7280',
    background: '#FFFFFF'
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Preview Header */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: selectedTheme.color }}
                />
                <span className="text-sm font-medium">Portfolio Preview</span>
                <Badge variant="secondary" className="text-xs">
                  {selectedTheme.name}
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              
              {user && (
                <Link to={`/builder/${selectedTheme.id}`}>
                  <Button size="sm">
                    <Edit3 className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          
          {/* Hero Section */}
          <div 
            className="relative px-8 py-16 text-center text-white"
            style={{
              background: `linear-gradient(135deg, ${selectedTheme.color}, ${selectedTheme.accent})`
            }}
          >
            <div className="relative z-10">
              <img 
                src={portfolioData.personal.avatar}
                alt={portfolioData.personal.name}
                className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-white shadow-lg object-cover"
              />
              
              <h1 className="text-4xl font-bold mb-4">
                {portfolioData.personal.name}
              </h1>
              
              <p className="text-xl opacity-90 mb-6">
                {portfolioData.personal.title}
              </p>
              
              <p className="text-lg opacity-80 max-w-2xl mx-auto mb-8">
                {portfolioData.personal.bio}
              </p>
              
              {/* Contact Info */}
              <div className="flex flex-wrap justify-center items-center gap-6 text-sm">
                {portfolioData.personal.email && (
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 mr-2" />
                    {portfolioData.personal.email}
                  </div>
                )}
                {portfolioData.personal.phone && (
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2" />
                    {portfolioData.personal.phone}
                  </div>
                )}
                {portfolioData.personal.location && (
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    {portfolioData.personal.location}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* About Section */}
          <section className="px-8 py-12">
            <h2 
              className="text-3xl font-bold mb-6"
              style={{ color: themeStyles.primary }}
            >
              {portfolioData.sections.about.title}
            </h2>
            <p className="text-lg leading-relaxed text-gray-600 mb-8">
              {portfolioData.sections.about.content}
            </p>
            
            {/* Skills */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4" style={{ color: themeStyles.primary }}>
                Skills & Expertise
              </h3>
              <div className="flex flex-wrap gap-3">
                {portfolioData.sections.skills.map((skill, index) => (
                  <Badge 
                    key={index} 
                    className="px-4 py-2 text-sm"
                    style={{ 
                      backgroundColor: `${selectedTheme.color}15`,
                      color: selectedTheme.color,
                      border: `1px solid ${selectedTheme.color}30`
                    }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </section>

          {/* Experience Section */}
          <section className="px-8 py-12 bg-gray-50">
            <h2 
              className="text-3xl font-bold mb-8"
              style={{ color: themeStyles.primary }}
            >
              Professional Experience
            </h2>
            
            <div className="space-y-8">
              {portfolioData.sections.experience.map((exp, index) => (
                <div key={index} className="relative">
                  <div className="flex items-start space-x-4">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: selectedTheme.color }}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="bg-white p-6 rounded-lg shadow-sm">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold mb-1" style={{ color: themeStyles.primary }}>
                              {exp.title}
                            </h3>
                            <p className="text-lg font-medium text-gray-700">
                              {exp.company}
                            </p>
                          </div>
                          <Badge variant="outline" className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {exp.period}
                          </Badge>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects Section */}
          <section className="px-8 py-12">
            <h2 
              className="text-3xl font-bold mb-8"
              style={{ color: themeStyles.primary }}
            >
              Featured Projects
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {portfolioData.sections.projects.map((project, index) => (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img 
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Badge className="mb-2" style={{ backgroundColor: selectedTheme.accent }}>
                        {project.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-3" style={{ color: themeStyles.primary }}>
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">
                        {project.category}
                      </Badge>
                      <Button variant="ghost" size="sm" className="p-2">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Testimonials Section */}
          {portfolioData.sections.testimonials && portfolioData.sections.testimonials.length > 0 && (
            <section className="px-8 py-12 bg-gray-50">
              <h2 
                className="text-3xl font-bold mb-8 text-center"
                style={{ color: themeStyles.primary }}
              >
                What People Say
              </h2>
              
              <div className="max-w-3xl mx-auto">
                {portfolioData.sections.testimonials.map((testimonial, index) => (
                  <Card key={index} className="p-8 text-center">
                    <CardContent>
                      <div className="flex justify-center mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      
                      <blockquote className="text-lg italic text-gray-600 mb-6">
                        "{testimonial.content}"
                      </blockquote>
                      
                      <div className="flex items-center justify-center space-x-3">
                        <img 
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-semibold" style={{ color: themeStyles.primary }}>
                            {testimonial.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Contact CTA Section */}
          <section 
            className="px-8 py-16 text-center text-white"
            style={{
              background: `linear-gradient(135deg, ${selectedTheme.color}, ${selectedTheme.accent})`
            }}
          >
            <h2 className="text-3xl font-bold mb-4">
              Let's Work Together
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Ready to bring your next project to life? Let's connect and discuss how we can collaborate.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-black hover:bg-gray-100"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-black"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
            </div>
            
            {/* Social Links */}
            <div className="flex justify-center space-x-6 mt-8">
              <Button variant="ghost" size="sm" className="text-white hover:text-gray-200">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:text-gray-200">
                <Github className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:text-gray-200">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:text-gray-200">
                <Globe className="h-5 w-5" />
              </Button>
            </div>
          </section>

          {/* Footer */}
          <footer className="px-8 py-8 bg-gray-900 text-gray-300 text-center">
            <p className="mb-4">
              © 2025 {portfolioData.personal.name}. All rights reserved.
            </p>
            <div className="flex justify-center items-center space-x-2 text-sm">
              <span>Built with</span>
              <div className="flex items-center space-x-1">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: selectedTheme.color }}
                />
                <span className="font-medium">PortfolioHub</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPreview;