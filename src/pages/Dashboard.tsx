import React from "react";
import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import BookingTable from "../components/BookingTable";
import EventCalendar from "../components/EventCalender";
import AllVenues from "../components/AllVenues";
import UserTable from "../components/UserTable"; 
import { useAuth } from "../context/AuthContext";
import { TrendingUp, MapPin, CalendarCheck, Users, ChevronDown, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { role } = useAuth();
  
  // Normalize role
  const rawRole = role ?? localStorage.getItem('role') ?? 'banquetadmin';
  const isSuperAdmin = String(rawRole).toLowerCase().includes('super');

  return (
    <div className="w-full space-y-6">
      
      {/* WELCOME SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Hello, Anita</h1>
          <p className="text-sm text-gray-500">Welcome back! Here's what's happening with your venues today.</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition shadow-sm">
            This Month <ChevronDown size={16} />
          </button>
          <button className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white rounded-lg px-4 py-2 text-sm font-medium transition shadow-sm">
            <Download size={16} /> Download
          </button>
        </div>
      </div>

      {/* DASHBOARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT SECTION */}
        <section className="lg:col-span-2 space-y-6 min-w-0">
          
          {/* STAT CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard title="Total Revenue" value="₹60,000" icon={TrendingUp} lastUpdated="Oct 2025" />
            <StatCard title="Total Venues" value="8,340" icon={MapPin} lastUpdated="Oct 2025" />
            <StatCard title="Total Bookings" value="12,320" icon={CalendarCheck} lastUpdated="Oct 2025" />
            <StatCard title="Guest Count" value="1,200" icon={Users} lastUpdated="Oct 2025" />
          </div>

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
               </div>
            </div>
          )}

          {/* BOOKING TABLE */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
             <div className="p- border-b border-gray-100 flex justify-between items-center">
                {/* <h3 className="font-semibold text-gray-800">Recent Bookings</h3> */}
                
             </div>
             <div className="overflow-x-auto">
                <div className="min-w-[800px] md:min-w-full">
                   <BookingTable />
                </div>
             </div>
          </div>
        </section>

        {/* RIGHT PANEL */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <EventCalendar />
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <AllVenues />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;