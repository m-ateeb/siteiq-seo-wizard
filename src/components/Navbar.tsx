
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <h1 className="text-2xl font-bold">
            Site<span className="text-accent">IQ</span>
          </h1>
        </div>

        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            <li>
              <a
                href="#features"
                className="font-medium hover:text-accent transition-colors"
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#analyze"
                className="font-medium hover:text-accent transition-colors"
              >
                Analyze
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className="font-medium hover:text-accent transition-colors"
              >
                Pricing
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="outline" className="hidden sm:flex">
            Login
          </Button>
          <Button className="gradient-bg">Get Started</Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
