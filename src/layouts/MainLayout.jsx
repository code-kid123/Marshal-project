import React from 'react';
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar"; 

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 md:px-20">
      {/* This is the Navbar we just fixed */}
      <Navbar />

      <main>
        {/* This shows your Home page content */}
        <Outlet /> 
      </main>
{/* 
      <footer className="mt-20 py-10 border-t border-white/10 text-gray-600 text-[10px] tracking-[0.2em] uppercase text-center">
        
      </footer> */}
    </div>
  );
};

export default MainLayout;