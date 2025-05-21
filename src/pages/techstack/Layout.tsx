
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TechStackLayout() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <div className="pt-24 pb-20">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
