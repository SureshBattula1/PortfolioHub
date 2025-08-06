import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { portfolioThemes } from '../data/mock';
import { 
  Search,
  Filter,
  Star,
  Eye,
  Crown,
  ArrowRight,
  Grid3X3,
  List,
  Palette
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

const ThemeGallery = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('popular');

  const categories = [
    { value: 'all', label: 'All Themes', count: portfolioThemes.length },
    { value: 'creative', label: 'Creative', count: portfolioThemes.filter(t => t.category === 'creative').length },
    { value: 'professional', label: 'Professional', count: portfolioThemes.filter(t => t.category === 'professional').length },
    { value: 'business', label: 'Business', count: portfolioThemes.filter(t => t.category === 'business').length },
    { value: 'technical', label: 'Technical', count: portfolioThemes.filter(t => t.category === 'technical').length },
    { value: 'entertainment', label: 'Entertainment', count: portfolioThemes.filter(t => t.category === 'entertainment').length }
  ];

  const filteredThemes = portfolioThemes.filter(theme => {
    const matchesSearch = theme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         theme.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || theme.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedThemes = [...filteredThemes].sort((a, b) => {
    if (sortBy === 'popular') return b.id - a.id; // Mock popularity by id
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'category') return a.category.localeCompare(b.category);
    return 0;
  });

  const canUseTheme = (theme) => {
    if (!user) return false;
    if (!theme.premium) return true;
    return user.subscription.plan !== 'free';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Portfolio Themes
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our collection of professionally designed themes. Each theme is crafted for specific industries and use cases.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
            {/* Search */}
            <div className="lg:col-span-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search themes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="lg:col-span-1">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label} ({category.count})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Sort */}
            <div className="lg:col-span-1">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="category">Category</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* View Mode */}
            <div className="lg:col-span-1 flex justify-end space-x-2">
              <Button 
                variant={viewMode === 'grid' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button 
                variant={viewMode === 'list' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={selectedCategory === category.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.value)}
                className="text-xs"
              >
                {category.label}
                <Badge variant="secondary" className="ml-2 text-xs">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            Showing {sortedThemes.length} of {portfolioThemes.length} themes
          </p>
          
          {user?.subscription.plan === 'free' && (
            <div className="flex items-center text-orange-600">
              <Crown className="h-4 w-4 mr-2" />
              <span className="text-sm">
                Upgrade to access all premium themes
              </span>
            </div>
          )}
        </div>

        {/* Themes Grid */}
        <div className={`grid gap-8 ${
          viewMode === 'grid' 
            ? 'md:grid-cols-2 lg:grid-cols-3' 
            : 'grid-cols-1'
        }`}>
          {sortedThemes.map((theme) => {
            const isAccessible = canUseTheme(theme);
            
            return (
              <Card 
                key={theme.id} 
                className={`group hover:shadow-xl transition-all duration-300 overflow-hidden ${
                  !isAccessible ? 'opacity-75' : ''
                }`}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={theme.image} 
                    alt={theme.name}
                    className={`w-full ${viewMode === 'grid' ? 'h-48' : 'h-32'} object-cover group-hover:scale-105 transition-transform duration-300`}
                  />
                  
                  {/* Overlay */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: `linear-gradient(45deg, ${theme.color}CC, ${theme.accent}CC)` }}
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-4 right-4 flex space-x-2">
                    {theme.premium && (
                      <Badge className="bg-yellow-500 text-yellow-900">
                        <Crown className="h-3 w-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                    <Badge variant="outline" className="bg-white/90 backdrop-blur text-gray-800">
                      <Star className="h-3 w-3 mr-1" />
                      4.8
                    </Badge>
                  </div>

                  {/* Preview Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="secondary" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      Live Preview
                    </Button>
                  </div>

                  {!isAccessible && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Crown className="h-8 w-8 mx-auto mb-2" />
                        <p className="font-medium">Premium Theme</p>
                      </div>
                    </div>
                  )}
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1 group-hover:text-blue-600 transition-colors">
                        {theme.name}
                      </CardTitle>
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="outline" className="capitalize text-xs">
                          <Palette className="h-3 w-3 mr-1" />
                          {theme.category}
                        </Badge>
                        <div className="flex items-center text-gray-500 text-xs">
                          <Eye className="h-3 w-3 mr-1" />
                          1.2k views
                        </div>
                      </div>
                    </div>
                    <div 
                      className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                      style={{ backgroundColor: theme.color }}
                    />
                  </div>
                  <CardDescription className="line-clamp-2">
                    {theme.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  {/* Features */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {theme.features.slice(0, 3).map((feature, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {theme.features.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{theme.features.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    {isAccessible ? (
                      <Link to={`/builder/${theme.id}`} className="flex-1">
                        <Button className="w-full group">
                          Use This Theme
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    ) : (
                      <Link to="/subscription" className="flex-1">
                        <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600">
                          <Crown className="mr-2 h-4 w-4" />
                          Upgrade to Use
                        </Button>
                      </Link>
                    )}
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* No Results */}
        {sortedThemes.length === 0 && (
          <div className="text-center py-12">
            <div className="mb-4">
              <Search className="h-16 w-16 text-gray-300 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No themes found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search or filter criteria
            </p>
            <Button 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* CTA Section */}
        {user?.subscription.plan === 'free' && (
          <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">
              Unlock All Premium Themes
            </h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Get access to our entire collection of premium themes, advanced customization options, and priority support.
            </p>
            <Link to="/subscription">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <Crown className="mr-2 h-5 w-5" />
                View Pricing Plans
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThemeGallery;