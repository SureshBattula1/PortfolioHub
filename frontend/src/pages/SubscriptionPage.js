import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { subscriptionPlans } from '../data/mock';
import { 
  Check,
  Crown,
  Zap,
  Shield,
  Headphones,
  Sparkles,
  Clock,
  CreditCard
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const SubscriptionPage = () => {
  const { user, updateSubscription } = useAuth();
  const [isAnnual, setIsAnnual] = useState(true);
  const [loading, setLoading] = useState(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleUpgrade = async (planId) => {
    setLoading(planId);
    
    // Mock payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    updateSubscription(planId);
    
    toast({
      title: "Subscription Updated!",
      description: `You've successfully upgraded to the ${subscriptionPlans.find(p => p.id === planId)?.name}.`,
    });
    
    setLoading(null);
    navigate('/dashboard');
  };

  const currentPlan = user?.subscription.plan || 'free';
  const isTrialActive = currentPlan === 'free' && user?.subscription.expiresAt;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Unlock the full potential of your portfolio with our premium features
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-3 bg-white p-1 rounded-lg border inline-flex">
            <span className={`px-3 py-2 text-sm font-medium ${!isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Monthly
            </span>
            <Switch
              checked={isAnnual}
              onCheckedChange={setIsAnnual}
            />
            <span className={`px-3 py-2 text-sm font-medium ${isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Annual
              <Badge className="ml-2 bg-green-100 text-green-800 text-xs">Save 30%</Badge>
            </span>
          </div>
        </div>

        {/* Current Subscription Status */}
        {user && (
          <div className="mb-8">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {currentPlan === 'free' ? (
                      <Clock className="h-8 w-8 text-orange-500" />
                    ) : (
                      <Crown className="h-8 w-8 text-yellow-500" />
                    )}
                    <div>
                      <h3 className="font-semibold text-blue-900">
                        Current Plan: {subscriptionPlans.find(p => p.id === currentPlan)?.name || 'Free Trial'}
                      </h3>
                      {isTrialActive && (
                        <p className="text-blue-700 text-sm">
                          Trial expires in {Math.max(0, Math.ceil((new Date(user.subscription.expiresAt) - new Date()) / (1000 * 60 * 60 * 24)))} days
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {subscriptionPlans.map((plan) => {
            const isCurrentPlan = currentPlan === plan.id;
            const displayPrice = plan.id === 'yearly' && !isAnnual ? plan.price / 12 : plan.price;
            const billingPeriod = plan.id === 'yearly' && !isAnnual ? '/month (billed annually)' : `/${plan.duration}`;
            
            return (
              <Card 
                key={plan.id} 
                className={`relative ${
                  plan.popular ? 'border-blue-500 shadow-xl scale-105' : 'border-gray-200'
                } ${isCurrentPlan ? 'ring-2 ring-green-500' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-blue-600 text-white px-4 py-1">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                {isCurrentPlan && (
                  <div className="absolute -top-4 right-4">
                    <Badge className="bg-green-600 text-white px-3 py-1">
                      Current Plan
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-6">
                  <div className="mb-4">
                    {plan.id === 'free' && <Clock className="h-8 w-8 text-gray-400 mx-auto" />}
                    {plan.id === 'monthly' && <Zap className="h-8 w-8 text-blue-500 mx-auto" />}
                    {plan.id === 'sixmonth' && <Shield className="h-8 w-8 text-purple-500 mx-auto" />}
                    {plan.id === 'yearly' && <Crown className="h-8 w-8 text-yellow-500 mx-auto" />}
                  </div>
                  
                  <CardTitle className="text-2xl font-bold">
                    {plan.name}
                  </CardTitle>
                  
                  <div className="mt-4">
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-bold">₹{displayPrice}</span>
                      <span className="text-gray-500 ml-1">{billingPeriod}</span>
                    </div>
                    
                    {plan.originalPrice && (
                      <div className="mt-2">
                        <span className="text-gray-400 line-through text-lg">₹{plan.originalPrice}</span>
                        <Badge variant="secondary" className="ml-2">
                          Save ₹{plan.originalPrice - plan.price}
                        </Badge>
                      </div>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Features */}
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <div className="pt-4">
                    {isCurrentPlan ? (
                      <Button disabled className="w-full">
                        <Check className="mr-2 h-4 w-4" />
                        Current Plan
                      </Button>
                    ) : plan.id === 'free' ? (
                      <Button variant="outline" className="w-full" disabled>
                        Free Trial Active
                      </Button>
                    ) : (
                      <Button 
                        onClick={() => handleUpgrade(plan.id)}
                        disabled={loading === plan.id}
                        className={`w-full ${
                          plan.popular 
                            ? 'bg-blue-600 hover:bg-blue-700' 
                            : ''
                        }`}
                      >
                        {loading === plan.id ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Processing...
                          </>
                        ) : (
                          <>
                            <CreditCard className="mr-2 h-4 w-4" />
                            {currentPlan === 'free' ? 'Start Trial' : 'Upgrade Now'}
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Feature Comparison */}
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <h2 className="text-2xl font-bold text-center mb-8">Feature Comparison</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-4">Features</th>
                  <th className="text-center py-4">Free Trial</th>
                  <th className="text-center py-4">Monthly</th>
                  <th className="text-center py-4">6 Months</th>
                  <th className="text-center py-4">Yearly</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Basic Themes', free: true, monthly: true, sixmonth: true, yearly: true },
                  { feature: 'Premium Themes', free: false, monthly: true, sixmonth: true, yearly: true },
                  { feature: 'Custom Domain', free: false, monthly: true, sixmonth: true, yearly: true },
                  { feature: 'Analytics Dashboard', free: false, monthly: true, sixmonth: true, yearly: true },
                  { feature: 'Priority Support', free: false, monthly: true, sixmonth: true, yearly: true },
                  { feature: 'Advanced Customization', free: false, monthly: true, sixmonth: true, yearly: true },
                  { feature: 'Team Collaboration', free: false, monthly: false, sixmonth: true, yearly: true },
                  { feature: 'White Label', free: false, monthly: false, sixmonth: false, yearly: true },
                ].map((row, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-4 font-medium">{row.feature}</td>
                    <td className="text-center py-4">
                      {row.free ? (
                        <Check className="h-5 w-5 text-green-500 mx-auto" />
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                    <td className="text-center py-4">
                      {row.monthly ? (
                        <Check className="h-5 w-5 text-green-500 mx-auto" />
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                    <td className="text-center py-4">
                      {row.sixmonth ? (
                        <Check className="h-5 w-5 text-green-500 mx-auto" />
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                    <td className="text-center py-4">
                      {row.yearly ? (
                        <Check className="h-5 w-5 text-green-500 mx-auto" />
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                question: "Can I change my plan later?",
                answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
              },
              {
                question: "What happens after my free trial ends?",
                answer: "After your 3-day free trial, you'll need to choose a paid plan to continue accessing premium features."
              },
              {
                question: "Do you offer refunds?",
                answer: "We offer a 30-day money-back guarantee for all paid plans. Contact support if you're not satisfied."
              },
              {
                question: "Can I cancel anytime?",
                answer: "Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period."
              }
            ].map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{faq.answer}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="mt-16 text-center bg-gray-100 p-8 rounded-lg">
          <Headphones className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Need Help Choosing?</h3>
          <p className="text-gray-600 mb-4">
            Our team is here to help you find the perfect plan for your needs.
          </p>
          <Button variant="outline">
            <Headphones className="mr-2 h-4 w-4" />
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage;