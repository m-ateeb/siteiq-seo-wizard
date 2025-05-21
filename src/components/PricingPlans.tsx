
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const PricingPlans = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: "Free",
      price: 0,
      description: "Basic SEO analysis for individuals",
      features: [
        "5 Website Analysis per month",
        "Basic SEO report",
        "Limited AI recommendations",
        "Email support"
      ],
      buttonText: "Get Started",
      buttonVariant: "outline",
      popular: false,
      delay: 0.3,
    },
    {
      name: "Pro",
      price: isAnnual ? 29 : 39,
      description: "Advanced SEO tools for professionals",
      features: [
        "Unlimited website analysis",
        "Comprehensive SEO reports",
        "Full AI recommendations",
        "Tech stack suggestions",
        "Priority email support",
        "API access"
      ],
      buttonText: "Subscribe",
      buttonVariant: "default",
      popular: true,
      delay: 0.5,
    },
    {
      name: "Enterprise",
      price: isAnnual ? 79 : 99,
      description: "Custom solutions for businesses",
      features: [
        "Everything in Pro",
        "Custom domain tracking",
        "White-label reports",
        "Advanced AI chatbot",
        "Dedicated support",
        "Custom integrations"
      ],
      buttonText: "Contact Sales",
      buttonVariant: "outline",
      popular: false,
      delay: 0.7,
    }
  ];

  return (
    <section id="pricing" className="py-24 relative">
      {/* Background effects */}
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 -left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-4 opacity-0 animate-fade-in">
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-gray-600 mb-8 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Choose the plan that best fits your needs. All plans include core SEO analysis features.
          </p>
          
          <div className="flex items-center justify-center space-x-3 mb-8 opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <span className={`text-sm font-medium ${!isAnnual ? "text-gray-900" : "text-gray-500"}`}>Monthly</span>
            <Switch
              checked={isAnnual}
              onCheckedChange={setIsAnnual}
              className="data-[state=checked]:bg-accent"
            />
            <div className="flex items-center">
              <span className={`text-sm font-medium ${isAnnual ? "text-gray-900" : "text-gray-500"}`}>Annually</span>
              <span className="ml-2 inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                Save 20%
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`opacity-0 animate-fade-in relative ${plan.popular ? 'border-accent shadow-lg shadow-accent/10' : 'border-gray-200'}`}
              style={{ animationDelay: `${plan.delay}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader>
                <CardTitle className="flex items-baseline">
                  <span className="text-2xl font-bold">{plan.name}</span>
                </CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-gray-500 ml-2">{plan.price > 0 ? `/month` : ""}</span>
                  {isAnnual && plan.price > 0 && (
                    <span className="block text-sm text-gray-500">billed annually</span>
                  )}
                </div>
                <p className="text-gray-600 mt-2">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="h-5 w-5 text-green-500 shrink-0 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${plan.popular ? 'gradient-bg text-white' : ''}`} 
                  variant={plan.buttonVariant as any}
                >
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="max-w-3xl mx-auto mt-16 text-center p-6 border border-gray-200 rounded-lg bg-white shadow-sm opacity-0 animate-fade-in" style={{ animationDelay: "0.9s" }}>
          <h3 className="text-xl font-bold mb-2">Need a custom solution?</h3>
          <p className="text-gray-600 mb-4">
            Contact our sales team for custom enterprise solutions tailored to your specific needs.
          </p>
          <Button variant="outline">Contact Sales</Button>
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;
