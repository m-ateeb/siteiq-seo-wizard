
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight, CheckCircle, AlertCircle } from "lucide-react";

export default function DemoSection() {
  const [url, setUrl] = useState("");
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!url) {
      setError("Please enter a website URL");
      return;
    }

    // Simple URL validation
    if (!url.match(/^(http|https):\/\/[a-zA-Z0-9-_.]+\.[a-zA-Z]{2,}(\/.*)?$/)) {
      setError("Please enter a valid URL (e.g., https://example.com)");
      return;
    }

    setStep(1);
    // Simulate analysis process
    setTimeout(() => setStep(2), 2000);
  };

  const steps = [
    {
      title: "Enter your website URL",
      description: "Provide your website address to begin the SEO analysis process.",
    },
    {
      title: "AI-powered analysis",
      description: "Our system analyzes your website using multiple APIs and advanced algorithms.",
    },
    {
      title: "Get actionable recommendations",
      description: "Receive personalized recommendations to improve your website's SEO performance.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>

      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <motion.div
          className="text-center mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-violet-600">
            See How SiteIQ Works
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Experience the power of AI-driven SEO analysis in three simple steps
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex mb-8 justify-center md:justify-start">
              {steps.map((s, i) => (
                <div key={i} className="flex items-center">
                  <motion.div
                    className={`
                      flex items-center justify-center w-10 h-10 rounded-full 
                      ${
                        step >= i
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                      }
                    `}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    animate={
                      step === i
                        ? {
                            boxShadow: [
                              "0 0 0 0 rgba(79, 70, 229, 0.4)",
                              "0 0 0 10px rgba(79, 70, 229, 0)",
                              "0 0 0 0 rgba(79, 70, 229, 0)",
                            ],
                          }
                        : {}
                    }
                    transition={{ duration: 2, repeat: step === i ? Number.POSITIVE_INFINITY : 0 }}
                  >
                    {step > i ? <CheckCircle className="h-5 w-5" /> : i + 1}
                  </motion.div>
                  {i < steps.length - 1 && (
                    <motion.div
                      className={`w-12 h-1 ${step > i ? "bg-gradient-to-r from-blue-600 to-purple-600" : "bg-slate-200 dark:bg-slate-700"}`}
                      animate={step === i ? { opacity: [0.5, 1, 0.5] } : {}}
                      transition={{ duration: 1.5, repeat: step === i ? Number.POSITIVE_INFINITY : 0 }}
                    ></motion.div>
                  )}
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="mb-8"
              >
                <h3 className="text-2xl font-semibold mb-2">{steps[step].title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">{steps[step].description}</p>

                {step === 0 && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                      <Input
                        type="url"
                        placeholder="https://yourwebsite.com"
                        className="pl-10 pr-4 py-2 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                      />
                    </div>

                    {error && (
                      <motion.div
                        className="flex items-center text-red-500 text-sm"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {error}
                      </motion.div>
                    )}

                    <Button
                      type="submit"
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white btn-glow"
                    >
                      Analyze
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                )}

                {step === 1 && (
                  <div className="flex flex-col items-center">
                    <div className="relative w-16 h-16 mb-4">
                      <motion.div
                        className="absolute inset-0 rounded-full border-4 border-blue-200 border-t-blue-600"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      ></motion.div>

                      <motion.div
                        className="absolute inset-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      ></motion.div>
                    </div>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">Analyzing {url}...</p>
                    <div className="mt-2 text-sm text-slate-500">This usually takes a few seconds</div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <motion.div
                      className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, type: "spring" }}
                    >
                      <div className="flex items-center text-green-700 dark:text-green-400 font-medium">
                        <CheckCircle className="h-5 w-5 mr-2" />
                        Analysis complete!
                      </div>
                    </motion.div>
                    <Button
                      onClick={() => setStep(0)}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white btn-glow"
                    >
                      Try another URL
                    </Button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 overflow-hidden">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="h-6 w-24 bg-slate-100 dark:bg-slate-700 rounded"></div>
              </div>

              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    className="space-y-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="h-8 bg-slate-100 dark:bg-slate-700 rounded w-full"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-slate-100 dark:bg-slate-700 rounded w-3/4"></div>
                      <div className="h-4 bg-slate-100 dark:bg-slate-700 rounded w-5/6"></div>
                      <div className="h-4 bg-slate-100 dark:bg-slate-700 rounded w-4/6"></div>
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    className="space-y-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="h-8 bg-slate-100 dark:bg-slate-700 rounded w-full animate-pulse"></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div
                        className="h-24 bg-slate-100 dark:bg-slate-700 rounded animate-pulse"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="h-24 bg-slate-100 dark:bg-slate-700 rounded animate-pulse"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                    <div className="space-y-2">
                      <div
                        className="h-4 bg-slate-100 dark:bg-slate-700 rounded w-full animate-pulse"
                        style={{ animationDelay: "0.3s" }}
                      ></div>
                      <div
                        className="h-4 bg-slate-100 dark:bg-slate-700 rounded w-5/6 animate-pulse"
                        style={{ animationDelay: "0.4s" }}
                      ></div>
                      <div
                        className="h-4 bg-slate-100 dark:bg-slate-700 rounded w-4/6 animate-pulse"
                        style={{ animationDelay: "0.5s" }}
                      ></div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    className="space-y-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <motion.div
                      className="h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded text-white flex items-center justify-center font-medium"
                      initial={{ y: -10 }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      SEO Report for {url || "yourwebsite.com"}
                    </motion.div>
                    <div className="grid grid-cols-2 gap-4">
                      <motion.div
                        className="p-3 bg-green-50 dark:bg-green-900/20 rounded border border-green-200 dark:border-green-800"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.2 }}
                      >
                        <div className="text-sm text-slate-600 dark:text-slate-400">Performance Score</div>
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">92/100</div>
                      </motion.div>
                      <motion.div
                        className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded border border-yellow-200 dark:border-yellow-800"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.3 }}
                      >
                        <div className="text-sm text-slate-600 dark:text-slate-400">SEO Score</div>
                        <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">78/100</div>
                      </motion.div>
                    </div>
                    <div className="space-y-2">
                      <motion.div
                        className="text-sm font-medium"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.4 }}
                      >
                        Top Recommendations:
                      </motion.div>
                      <motion.div
                        className="p-2 bg-slate-50 dark:bg-slate-800 rounded text-sm"
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.5 }}
                      >
                        Optimize image sizes to improve loading speed
                      </motion.div>
                      <motion.div
                        className="p-2 bg-slate-50 dark:bg-slate-800 rounded text-sm"
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.6 }}
                      >
                        Add meta descriptions to missing pages
                      </motion.div>
                      <motion.div
                        className="p-2 bg-slate-50 dark:bg-slate-800 rounded text-sm"
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.7 }}
                      >
                        Improve mobile responsiveness
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl animate-pulse"></div>
            <div
              className="absolute -bottom-8 -left-8 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
