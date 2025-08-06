import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { portfolioThemes, mockPortfolioData } from '../data/mock';
import { 
  Plus, 
  Edit3, 
  Eye, 
  Share2, 
  Settings, 
  Calendar,
  TrendingUp,
  Users,
  Globe,
  Crown,
  Clock
} from 'lucide-react';

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [portfolioStats] = useState({
    views: 1247,
    visitors: 89,
    shares: 23,
    growth: 12.5
  });

  if (!user) {
    navigate('/login');
    return null;
  }

  const currentTheme = portfolioThemes.find(t => t.id === user.portfolio.themeId);
  const isTrialActive = user.subscription.plan === 'free';
  const trialDaysLeft = Math.max(0, Math.ceil((new Date(user.subscription.expiresAt) - new Date()) / (1000 * 60 * 60 * 24)));

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-lg text-gray-600">
            Here's what's happening with your portfolio today
          </p>
        </div>

        {/* Trial Alert */}
        {isTrialActive && (
          <div className="mb-8">
            <Card className="border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-orange-100 rounded-full">
                      <Clock className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-orange-900">
                        Free Trial Active
                      </h3>
                      <p className="text-orange-700">
                        {trialDaysLeft} days remaining in your free trial
                      </p>
                    </div>
                  </div>
                  <Link to="/subscription">
                    <Button className="bg-orange-600 hover:bg-orange-700">
                      <Crown className="mr-2 h-4 w-4" />
                      Upgrade Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Portfolio Views</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{portfolioStats.views.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +{portfolioStats.growth}% from last month
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unique Visitors</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{portfolioStats.visitors}</div>
              <p className="text-xs text-muted-foreground">
                This month
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Shares</CardTitle>
              <Share2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{portfolioStats.shares}</div>
              <p className="text-xs text-muted-foreground">
                Social media shares
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Profile Completion</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">85%</div>
              <Progress value={85} className="mt-2" />
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Current Portfolio */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Your Portfolio
                  <Badge variant={user.portfolio.published ? "default" : "secondary"}>
                    {user.portfolio.published ? "Published" : "Draft"}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Manage and customize your professional portfolio
                </CardDescription>
              </CardHeader>
              <CardContent>
                {user.portfolio.themeId ? (
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <img 
                        src={currentTheme?.image} 
                        alt={currentTheme?.name}
                        className="w-24 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{currentTheme?.name}</h3>
                        <p className="text-gray-600 mb-3">{currentTheme?.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {currentTheme?.features.map((feature, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-3">
                      <Link to={`/builder/${user.portfolio.themeId}`}>
                        <Button>
                          <Edit3 className="mr-2 h-4 w-4" />
                          Edit Portfolio
                        </Button>
                      </Link>
                      <Link to={`/preview/${user.portfolio.id}`}>
                        <Button variant="outline">
                          <Eye className="mr-2 h-4 w-4" />
                          Preview
                        </Button>
                      </Link>
                      <Button variant="outline">
                        <Share2 className="mr-2 h-4 w-4" />
                        Share
                      </Button>
                      <Button variant="outline">
                        <Globe className="mr-2 h-4 w-4" />
                        Visit Live Site
                      </Button>
                    </div>

                    {!user.portfolio.published && (
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-blue-800 font-medium mb-2">Ready to go live?</p>
                        <p className="text-blue-600 text-sm mb-3">
                          Your portfolio is ready to publish. Share it with the world!
                        </p>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          Publish Portfolio
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="mb-4">
                      <Globe className="h-16 w-16 text-gray-300 mx-auto" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No Portfolio Yet
                    </h3>
                    <p className="text-gray-500 mb-6">
                      Get started by choosing a theme and creating your first portfolio
                    </p>
                    <Link to="/themes">
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Create Portfolio
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Common tasks to improve your portfolio
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4 flex-col">
                    <Plus className="h-6 w-6 mb-2" />
                    Add Project
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex-col">
                    <Edit3 className="h-6 w-6 mb-2" />
                    Update Bio
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex-col">
                    <Settings className="h-6 w-6 mb-2" />
                    Customize Theme
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex-col">
                    <TrendingUp className="h-6 w-6 mb-2" />
                    View Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Account Status */}
            <Card>
              <CardHeader>
                <CardTitle>Account Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Plan</span>
                  <Badge variant={user.subscription.plan === 'free' ? 'secondary' : 'default'}>
                    {user.subscription.plan === 'free' ? 'Free Trial' : 'Premium'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Status</span>
                  <Badge variant="default" className="bg-green-100 text-green-800">
                    Active
                  </Badge>
                </div>
                {isTrialActive ? (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Trial ends</span>
                    <span className="text-sm font-medium">
                      {trialDaysLeft} days
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Next billing</span>
                    <span className="text-sm font-medium">
                      <Calendar className="inline h-3 w-3 mr-1" />
                      Jan 15, 2025
                    </span>
                  </div>
                )}
                <Link to="/subscription">
                  <Button variant="outline" size="sm" className="w-full">
                    {isTrialActive ? 'Upgrade Plan' : 'Manage Subscription'}
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    <span className="text-gray-600">Portfolio viewed 15 times today</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                    <span className="text-gray-600">Profile updated 2 days ago</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                    <span className="text-gray-600">New theme applied 5 days ago</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
                    <span className="text-gray-600">Account created 7 days ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Help & Support */}
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  📚 View Tutorials
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  💬 Contact Support
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  🚀 Feature Requests
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;