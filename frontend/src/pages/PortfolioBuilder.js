import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { portfolioThemes, mockPortfolioData } from '../data/mock';
import { 
  Save,
  Eye,
  Settings,
  Plus,
  Trash2,
  Upload,
  Palette,
  Type,
  Layout,
  Image as ImageIcon,
  Globe,
  Share2,
  ArrowLeft
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const PortfolioBuilder = () => {
  const { themeId } = useParams();
  const { user, updatePortfolio } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [portfolioData, setPortfolioData] = useState(mockPortfolioData);
  const [activeTab, setActiveTab] = useState('personal');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (themeId) {
      const theme = portfolioThemes.find(t => t.id === parseInt(themeId));
      setSelectedTheme(theme);
      
      if (user && theme) {
        updatePortfolio({ themeId: theme.id });
      }
    }
  }, [themeId, user, updatePortfolio]);

  if (!user) {
    navigate('/login');
    return null;
  }

  if (!selectedTheme) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Theme not found</h2>
          <Button onClick={() => navigate('/themes')}>
            Back to Themes
          </Button>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    setIsSaving(true);
    // Mock save - in real app, this would be an API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    updatePortfolio({
      themeId: selectedTheme.id,
      data: portfolioData,
      lastModified: new Date().toISOString()
    });
    
    toast({
      title: "Portfolio saved!",
      description: "Your changes have been saved successfully.",
    });
    
    setIsSaving(false);
  };

  const handlePersonalDataChange = (field, value) => {
    setPortfolioData({
      ...portfolioData,
      personal: {
        ...portfolioData.personal,
        [field]: value
      }
    });
  };

  const handleSectionDataChange = (section, data) => {
    setPortfolioData({
      ...portfolioData,
      sections: {
        ...portfolioData.sections,
        [section]: data
      }
    });
  };

  const addExperience = () => {
    const newExperience = {
      title: '',
      company: '',
      period: '',
      description: ''
    };
    setPortfolioData({
      ...portfolioData,
      sections: {
        ...portfolioData.sections,
        experience: [...portfolioData.sections.experience, newExperience]
      }
    });
  };

  const updateExperience = (index, field, value) => {
    const updatedExperience = [...portfolioData.sections.experience];
    updatedExperience[index] = {
      ...updatedExperience[index],
      [field]: value
    };
    handleSectionDataChange('experience', updatedExperience);
  };

  const removeExperience = (index) => {
    const updatedExperience = portfolioData.sections.experience.filter((_, i) => i !== index);
    handleSectionDataChange('experience', updatedExperience);
  };

  const addProject = () => {
    const newProject = {
      title: '',
      category: '',
      image: '',
      description: ''
    };
    setPortfolioData({
      ...portfolioData,
      sections: {
        ...portfolioData.sections,
        projects: [...portfolioData.sections.projects, newProject]
      }
    });
  };

  const updateProject = (index, field, value) => {
    const updatedProjects = [...portfolioData.sections.projects];
    updatedProjects[index] = {
      ...updatedProjects[index],
      [field]: value
    };
    handleSectionDataChange('projects', updatedProjects);
  };

  const removeProject = (index) => {
    const updatedProjects = portfolioData.sections.projects.filter((_, i) => i !== index);
    handleSectionDataChange('projects', updatedProjects);
  };

  const addSkill = () => {
    const skills = [...portfolioData.sections.skills, ''];
    handleSectionDataChange('skills', skills);
  };

  const updateSkill = (index, value) => {
    const updatedSkills = [...portfolioData.sections.skills];
    updatedSkills[index] = value;
    handleSectionDataChange('skills', updatedSkills);
  };

  const removeSkill = (index) => {
    const updatedSkills = portfolioData.sections.skills.filter((_, i) => i !== index);
    handleSectionDataChange('skills', updatedSkills);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Builder Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate('/themes')}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Themes
              </Button>
              
              <div className="flex items-center space-x-3">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: selectedTheme.color }}
                />
                <div>
                  <h1 className="font-semibold text-gray-900">{selectedTheme.name}</h1>
                  <p className="text-sm text-gray-500">Portfolio Builder</p>
                </div>
                <Badge variant="outline" className="capitalize">
                  {selectedTheme.category}
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate(`/preview/${user.portfolio.id}`)}
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              
              <Button 
                size="sm"
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </>
                )}
              </Button>
              
              <Button size="sm" variant="secondary">
                <Globe className="h-4 w-4 mr-2" />
                Publish
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Editor Panel */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Portfolio Editor
                </CardTitle>
                <CardDescription>
                  Customize your portfolio content and sections
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid grid-cols-4 w-full mb-6">
                    <TabsTrigger value="personal" className="flex items-center">
                      <Type className="h-4 w-4 mr-1" />
                      Personal
                    </TabsTrigger>
                    <TabsTrigger value="experience" className="flex items-center">
                      <Layout className="h-4 w-4 mr-1" />
                      Experience
                    </TabsTrigger>
                    <TabsTrigger value="projects" className="flex items-center">
                      <ImageIcon className="h-4 w-4 mr-1" />
                      Projects
                    </TabsTrigger>
                    <TabsTrigger value="design" className="flex items-center">
                      <Palette className="h-4 w-4 mr-1" />
                      Design
                    </TabsTrigger>
                  </TabsList>

                  {/* Personal Information Tab */}
                  <TabsContent value="personal" className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={portfolioData.personal.name}
                            onChange={(e) => handlePersonalDataChange('name', e.target.value)}
                            placeholder="Your full name"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="title">Professional Title</Label>
                          <Input
                            id="title"
                            value={portfolioData.personal.title}
                            onChange={(e) => handlePersonalDataChange('title', e.target.value)}
                            placeholder="Your job title or profession"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={portfolioData.personal.email}
                            onChange={(e) => handlePersonalDataChange('email', e.target.value)}
                            placeholder="your.email@example.com"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            value={portfolioData.personal.phone}
                            onChange={(e) => handlePersonalDataChange('phone', e.target.value)}
                            placeholder="Your phone number"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="location">Location</Label>
                          <Input
                            id="location"
                            value={portfolioData.personal.location}
                            onChange={(e) => handlePersonalDataChange('location', e.target.value)}
                            placeholder="City, Country"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="avatar">Profile Photo URL</Label>
                          <div className="flex space-x-2">
                            <Input
                              id="avatar"
                              value={portfolioData.personal.avatar}
                              onChange={(e) => handlePersonalDataChange('avatar', e.target.value)}
                              placeholder="Image URL"
                            />
                            <Button variant="outline" size="sm">
                              <Upload className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <div>
                          <Label htmlFor="bio">Bio</Label>
                          <Textarea
                            id="bio"
                            value={portfolioData.personal.bio}
                            onChange={(e) => handlePersonalDataChange('bio', e.target.value)}
                            placeholder="Write a brief professional bio..."
                            rows={4}
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="about">About Section</Label>
                      <Textarea
                        id="about"
                        value={portfolioData.sections.about.content}
                        onChange={(e) => handleSectionDataChange('about', { 
                          ...portfolioData.sections.about, 
                          content: e.target.value 
                        })}
                        placeholder="Tell your story..."
                        rows={6}
                      />
                    </div>
                    
                    {/* Skills Section */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <Label>Skills</Label>
                        <Button variant="outline" size="sm" onClick={addSkill}>
                          <Plus className="h-4 w-4 mr-1" />
                          Add Skill
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        {portfolioData.sections.skills.map((skill, index) => (
                          <div key={index} className="flex space-x-2">
                            <Input
                              value={skill}
                              onChange={(e) => updateSkill(index, e.target.value)}
                              placeholder="Skill name"
                            />
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => removeSkill(index)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  {/* Experience Tab */}
                  <TabsContent value="experience" className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium">Work Experience</h3>
                      <Button onClick={addExperience}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Experience
                      </Button>
                    </div>
                    
                    <div className="space-y-6">
                      {portfolioData.sections.experience.map((exp, index) => (
                        <Card key={index} className="p-4">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-medium">Experience #{index + 1}</h4>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => removeExperience(index)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <Label>Job Title</Label>
                              <Input
                                value={exp.title}
                                onChange={(e) => updateExperience(index, 'title', e.target.value)}
                                placeholder="Senior Developer"
                              />
                            </div>
                            
                            <div>
                              <Label>Company</Label>
                              <Input
                                value={exp.company}
                                onChange={(e) => updateExperience(index, 'company', e.target.value)}
                                placeholder="Company Name"
                              />
                            </div>
                            
                            <div>
                              <Label>Period</Label>
                              <Input
                                value={exp.period}
                                onChange={(e) => updateExperience(index, 'period', e.target.value)}
                                placeholder="2020 - Present"
                              />
                            </div>
                          </div>
                          
                          <div className="mt-4">
                            <Label>Description</Label>
                            <Textarea
                              value={exp.description}
                              onChange={(e) => updateExperience(index, 'description', e.target.value)}
                              placeholder="Describe your role and achievements..."
                              rows={3}
                            />
                          </div>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  {/* Projects Tab */}
                  <TabsContent value="projects" className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium">Portfolio Projects</h3>
                      <Button onClick={addProject}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Project
                      </Button>
                    </div>
                    
                    <div className="space-y-6">
                      {portfolioData.sections.projects.map((project, index) => (
                        <Card key={index} className="p-4">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-medium">Project #{index + 1}</h4>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => removeProject(index)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <Label>Project Title</Label>
                              <Input
                                value={project.title}
                                onChange={(e) => updateProject(index, 'title', e.target.value)}
                                placeholder="Project Name"
                              />
                            </div>
                            
                            <div>
                              <Label>Category</Label>
                              <Input
                                value={project.category}
                                onChange={(e) => updateProject(index, 'category', e.target.value)}
                                placeholder="Web Design, Mobile App, etc."
                              />
                            </div>
                            
                            <div>
                              <Label>Image URL</Label>
                              <div className="flex space-x-2">
                                <Input
                                  value={project.image}
                                  onChange={(e) => updateProject(index, 'image', e.target.value)}
                                  placeholder="Project image URL"
                                />
                                <Button variant="outline" size="sm">
                                  <Upload className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-4">
                            <Label>Description</Label>
                            <Textarea
                              value={project.description}
                              onChange={(e) => updateProject(index, 'description', e.target.value)}
                              placeholder="Describe your project..."
                              rows={3}
                            />
                          </div>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  {/* Design Tab */}
                  <TabsContent value="design" className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium mb-4">Theme Customization</h3>
                      <p className="text-gray-600 mb-6">
                        Customize the appearance of your portfolio theme.
                      </p>
                      
                      {/* Color Picker */}
                      <div className="grid md:grid-cols-2 gap-6">
                        <Card className="p-4">
                          <h4 className="font-medium mb-3">Primary Color</h4>
                          <div className="flex items-center space-x-3">
                            <div 
                              className="w-12 h-12 rounded-lg border-2 border-gray-200"
                              style={{ backgroundColor: selectedTheme.color }}
                            />
                            <div>
                              <p className="text-sm font-medium">{selectedTheme.color}</p>
                              <Button variant="outline" size="sm" className="mt-1">
                                Change Color
                              </Button>
                            </div>
                          </div>
                        </Card>
                        
                        <Card className="p-4">
                          <h4 className="font-medium mb-3">Accent Color</h4>
                          <div className="flex items-center space-x-3">
                            <div 
                              className="w-12 h-12 rounded-lg border-2 border-gray-200"
                              style={{ backgroundColor: selectedTheme.accent }}
                            />
                            <div>
                              <p className="text-sm font-medium">{selectedTheme.accent}</p>
                              <Button variant="outline" size="sm" className="mt-1">
                                Change Color
                              </Button>
                            </div>
                          </div>
                        </Card>
                      </div>
                      
                      {/* Typography */}
                      <Card className="p-4">
                        <h4 className="font-medium mb-3">Typography</h4>
                        <div className="space-y-3">
                          <div>
                            <Label>Heading Font</Label>
                            <Input value="Inter" disabled />
                          </div>
                          <div>
                            <Label>Body Font</Label>
                            <Input value="Inter" disabled />
                          </div>
                          <p className="text-sm text-gray-500">
                            Custom typography options available in premium plans.
                          </p>
                        </div>
                      </Card>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Live Preview</span>
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4 mr-1" />
                      Share
                    </Button>
                  </CardTitle>
                  <CardDescription>
                    See how your portfolio looks in real-time
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="bg-gray-100 rounded-lg p-4 aspect-[3/4] overflow-hidden">
                    <div className="bg-white rounded shadow-sm h-full p-4 overflow-y-auto text-xs">
                      {/* Mini Preview */}
                      <div className="text-center mb-4">
                        <div 
                          className="w-12 h-12 rounded-full mx-auto mb-2 bg-cover bg-center"
                          style={{ backgroundImage: `url(${portfolioData.personal.avatar})` }}
                        />
                        <h3 className="font-bold text-sm">{portfolioData.personal.name}</h3>
                        <p className="text-gray-600 text-xs">{portfolioData.personal.title}</p>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="font-semibold text-xs mb-2">About</h4>
                        <p className="text-gray-600 text-xs line-clamp-3">
                          {portfolioData.sections.about.content}
                        </p>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="font-semibold text-xs mb-2">Skills</h4>
                        <div className="flex flex-wrap gap-1">
                          {portfolioData.sections.skills.slice(0, 6).map((skill, index) => (
                            <Badge key={index} variant="secondary" className="text-xs py-0">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="font-semibold text-xs mb-2">Experience</h4>
                        {portfolioData.sections.experience.slice(0, 2).map((exp, index) => (
                          <div key={index} className="mb-2">
                            <p className="font-medium text-xs">{exp.title}</p>
                            <p className="text-gray-600 text-xs">{exp.company}</p>
                          </div>
                        ))}
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-xs mb-2">Projects</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {portfolioData.sections.projects.slice(0, 4).map((project, index) => (
                            <div key={index} className="bg-gray-100 rounded p-2">
                              <div className="bg-gray-200 h-12 rounded mb-1"></div>
                              <p className="text-xs font-medium truncate">{project.title}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => navigate(`/preview/${user.portfolio.id}`)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      Full Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              {/* Theme Info */}
              <Card className="mt-4">
                <CardHeader>
                  <CardTitle className="text-sm">Theme Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: selectedTheme.color }}
                    />
                    <span className="text-sm font-medium">{selectedTheme.name}</span>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    {selectedTheme.description}
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {selectedTheme.features.map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioBuilder;