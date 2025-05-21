
import React from "react";
import { motion } from "framer-motion";

interface AnimatedFeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}

export default function AnimatedFeature({ icon, title, description, delay = 0 }: AnimatedFeatureProps) {
  return (
    <motion.div
      className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-200 dark:border-slate-700 relative overflow-hidden transition-all duration-300 hover:shadow-xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5 }}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
      
      <motion.div
        className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4"
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: "spring", stiffness: 300, damping: 10 }}
      >
        {icon}
      </motion.div>
      
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400">{description}</p>
      
      {/* Background decorative elements */}
      <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-500/5 rounded-full"></div>
    </motion.div>
  );
}
