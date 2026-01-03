<<<<<<< HEAD

=======
import React, { useState } from "react";
>>>>>>> e920663475baffca927dfe1b49d8c8b9d58d84f7
import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import BookingTable from "../components/BookingTable";
import EventCalendar from "../components/EventCalender";
import AllVenues from "../components/AllVenues";
import UserTable from "../components/UserTable"; 
import { useAuth } from "../context/AuthContext";
<<<<<<< HEAD
import { TrendingUp, MapPin, CalendarCheck, Users, ChevronDown, Download } from "lucide-react";
=======
import { TrendingUp, MapPin, CalendarCheck, Users, ChevronDown, Download, Check, X, FileText, Sparkles } from "lucide-react";
>>>>>>> e920663475baffca927dfe1b49d8c8b9d58d84f7
import { useNavigate } from "react-router-dom";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { role } = useAuth();
  
  // Download states
  const [isDownloading, setIsDownloading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 4000);
    }, 1800);
  };

  const rawRole = role ?? localStorage.getItem('role') ?? 'banquetadmin';
  const isSuperAdmin = String(rawRole).toLowerCase().includes('super');

  return (
<<<<<<< HEAD
    <div className="w-full space-y-6">
=======
    <div className="w-full space-y-6 relative min-h-screen">
>>>>>>> e920663475baffca927dfe1b49d8c8b9d58d84f7
      
      {/* WELCOME SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
<<<<<<< HEAD
          <h1 className="text-2xl font-bold text-gray-800">Hello, Anita</h1>
          <p className="text-sm text-gray-500">Welcome back! Here's what's happening with your venues today.</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition shadow-sm">
            This Month <ChevronDown size={16} />
          </button>
          <button className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white rounded-lg px-4 py-2 text-sm font-medium transition shadow-sm">
            <Download size={16} /> Download
=======
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Hello, Anita</h1>
          <p className="text-sm text-gray-500 font-medium italic">Welcome back! Here's the latest pulse of your venues.</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition shadow-sm">
            This Month <ChevronDown size={16} />
          </button>
          
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 disabled:bg-red-400 text-white rounded-xl px-5 py-2 text-sm font-bold transition-all shadow-md active:scale-95"
          >
            {isDownloading ? <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <Download size={16} />}
            {isDownloading ? "Preparing..." : "Download Report"}
>>>>>>> e920663475baffca927dfe1b49d8c8b9d58d84f7
          </button>
        </div>
      </div>

<<<<<<< HEAD
      {/* DASHBOARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT SECTION */}
        <section className="lg:col-span-2 space-y-6 min-w-0">
          
          {/* STAT CARDS */}
=======
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT SECTION */}
        <section className="lg:col-span-2 space-y-6 min-w-0">
>>>>>>> e920663475baffca927dfe1b49d8c8b9d58d84f7
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard title="Total Revenue" value="₹60,000" icon={TrendingUp} lastUpdated="Oct 2025" />
            <StatCard title="Total Venues" value="8,340" icon={MapPin} lastUpdated="Oct 2025" />
            <StatCard title="Total Bookings" value="12,320" icon={CalendarCheck} lastUpdated="Oct 2025" />
            <StatCard title="Guest Count" value="1,200" icon={Users} lastUpdated="Oct 2025" />
          </div>

<<<<<<< HEAD
          {/* CHART */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <RevenueChart />
          </div>

          {/* CONDITIONAL USER TABLE (Super Admin Only) */}
          {isSuperAdmin && (
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
               <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-semibold text-gray-800">User Management</h3>
                    <button
              onClick={() => navigate("/users")}
              className="inline-flex items-center px-3 py-1.5 bg-red-600 text-white text-sm rounded-md hover:bg-indigo-700"
            >
              See all
            </button>
               </div>
               <div className="overflow-x-auto">
                  <div className="min-w-[800px] md:min-w-full">
                     <UserTable limit={5} /> 
                  </div>
=======
          <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm">
            <RevenueChart />
          </div>

          {/* RESTORED USER TABLE SECTION */}
          {isSuperAdmin && (
            <div className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm">
               <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                  <h3 className="font-bold text-gray-800">User Management</h3>
                  <button 
                    onClick={() => navigate("/users")} 
                    className="inline-flex items-center px-4 py-1.5 bg-red-50 text-red-600 font-bold text-xs rounded-full hover:bg-red-100 transition"
                  >
                    See all users
                  </button>
               </div>
               <div className="overflow-x-auto">
                  <UserTable limit={5} /> 
>>>>>>> e920663475baffca927dfe1b49d8c8b9d58d84f7
               </div>
            </div>
          )}

<<<<<<< HEAD
          {/* BOOKING TABLE */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
             <div className="p- border-b border-gray-100 flex justify-between items-center">
                {/* <h3 className="font-semibold text-gray-800">Recent Bookings</h3> */}
                
             </div>
             <div className="overflow-x-auto">
                <div className="min-w-[800px] md:min-w-full">
                   <BookingTable />
                </div>
=======
          {/* BOOKING TABLE SECTION */}
          <div className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm">
             <div className="p-6 border-b border-gray-50">
                <h3 className="font-bold text-gray-800">Recent Bookings</h3>
             </div>
             <div className="overflow-x-auto p-2">
                <BookingTable />
>>>>>>> e920663475baffca927dfe1b49d8c8b9d58d84f7
             </div>
          </div>
        </section>

        {/* RIGHT PANEL */}
        <aside className="lg:col-span-1 space-y-6">
<<<<<<< HEAD
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <EventCalendar />
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
=======
          <div className="bg-white border border-gray-100 rounded-[2rem] p-2 shadow-sm">
            <EventCalendar />
          </div>
          <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm">
>>>>>>> e920663475baffca927dfe1b49d8c8b9d58d84f7
            <AllVenues />
          </div>
        </aside>
      </div>
<<<<<<< HEAD
=======

      {/* --- PURE TAILWIND SUCCESS POPUP --- */}
      {showSuccess && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-6 bg-gray-900/30 backdrop-blur-md transition-opacity duration-500">
          <div className="bg-white rounded-[3.5rem] p-10 shadow-2xl border border-white max-w-sm w-full text-center relative overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
            <div className="absolute top-0 left-0 h-1.5 bg-red-500 rounded-full w-full origin-left" style={{ animation: 'shrink 4s linear forwards' }} />
            
            <button onClick={() => setShowSuccess(false)} className="absolute top-8 right-8 text-gray-300 hover:text-gray-900 transition-colors">
              <X size={20} />
            </button>

            <div className="relative mx-auto w-24 h-24 mb-6">
               <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-20" />
               <div className="relative bg-green-500 text-white w-full h-full rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                  <Check size={40} strokeWidth={3} />
               </div>
            </div>

            <h3 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Success!</h3>
            <p className="text-gray-500 text-sm mb-8 font-medium">Your report is ready and downloaded.</p>

            <div className="bg-red-50/50 rounded-3xl p-5 flex items-center gap-4 mb-8 border border-red-100/50 text-left">
              <div className="bg-white p-3 rounded-2xl shadow-sm text-red-500">
                <FileText size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-bold text-gray-800 truncate uppercase tracking-tight">Report_Jan_2026.pdf</p>
                <p className="text-[11px] text-red-400 font-bold tracking-wide mt-0.5">2.4 MB • COMPLETE</p>
              </div>
            </div>

            <button onClick={() => setShowSuccess(false)} className="w-full py-4 bg-gray-900 text-white rounded-2xl text-sm font-black hover:bg-red-500 transition-all active:scale-95 shadow-lg">
              Continue
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes shrink { from { transform: scaleX(1); } to { transform: scaleX(0); } }
      `}</style>
>>>>>>> e920663475baffca927dfe1b49d8c8b9d58d84f7
    </div>
  );
};

export default Dashboard;