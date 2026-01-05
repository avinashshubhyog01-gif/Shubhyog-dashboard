import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Menu, X } from "lucide-react";

const MainLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="h-screen w-screen flex bg-[#f6f7fb] overflow-hidden">
      {/* MOBILE OVERLAY */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div className={`
        fixed inset-y-0 left-0 z-50 transform lg:relative lg:translate-x-0 transition duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        {/* Pass the close function as a prop */}
        <Sidebar closeSidebar={() => setIsSidebarOpen(false)} />
      </div>

      {/* CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        {/* MOBILE TOP BAR (Hidden on Desktop) */}
        <header className="flex items-center justify-between px-4 bg-white border-b lg:hidden h-16 flex-shrink-0">
           <div className="flex items-center gap-3">
             <button 
               onClick={toggleSidebar}
               className="p-2 hover:bg-gray-100 rounded-lg transition"
             >
               {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
             </button>
             <img src="/shubhyog-logo-black.svg" alt="Logo" className="h-8" />
           </div>
        </header>
        
        {/* DESKTOP HEADER */}
        <Header />

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;