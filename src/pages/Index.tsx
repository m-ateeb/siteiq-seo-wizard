
import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import UrlAnalyzer from "@/components/UrlAnalyzer";
import PricingPlans from "@/components/PricingPlans";
import Footer from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    // Update page title
    document.title = "SiteIQ - AI-Powered SEO Analysis & Recommendations";
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Features />
      <UrlAnalyzer />
      <PricingPlans />
      <Footer />
    </div>
  );
};

export default Index;
