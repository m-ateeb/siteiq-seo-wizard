
import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import UrlAnalyzer from "@/components/UrlAnalyzer";
import PricingPlans from "@/components/PricingPlans";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const Index = () => {
  useEffect(() => {
    // Update page title
    document.title = "SiteIQ - AI-Powered SEO Analysis & Recommendations";
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Hero />
        <div className="relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full filter blur-3xl" />
          <div className="absolute bottom-40 left-20 w-72 h-72 bg-secondary/5 rounded-full filter blur-3xl" />
          <Features />
        </div>
        <div className="relative">
          <div className="absolute top-40 left-0 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl" />
          <UrlAnalyzer />
        </div>
        <PricingPlans />
        <Footer />
      </motion.div>
    </div>
  );
};

export default Index;
