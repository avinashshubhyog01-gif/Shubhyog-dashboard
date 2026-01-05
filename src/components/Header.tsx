import React, { useState } from "react";
import { Bell, ChevronDown, MessageSquare, Clock, CheckCheck } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  // Mock Notifications Data
  const [notifications] = useState([
    { id: 1, title: "New Venue Inquiry", desc: "Rahul requested a quote for NJJ Garden", time: "2m ago", read: false },
    { id: 2, title: "Payment Received", desc: "Transaction for Royal Heritage confirmed", time: "1h ago", read: true },
  ]);

  const getPageTitle = () => {
    const parts = location.pathname.split('/').filter(Boolean);
    const base = parts[0] || 'dashboard';

    if (base === 'content-management') {
      const sub = parts[1] || 'banner';
      const contentTitles: Record<string, string> = {
        banner: 'Banner Management',
        categories: 'Category Management',
        offers: 'Offers & Promotions',
        'logo-icon': 'Logo & Icon Manager',
        'app-theme': 'App Color & Theme',
      };
      return `Content Management / ${contentTitles[sub] ?? sub}`;
    }

    const titles: Record<string, string> = {
      dashboard: 'Dashboard', venues: 'Venues', bookings: 'Bookings',
      categories: 'Categories', attendees: 'Attendees', settings: 'Settings', profile: 'Profile',
    };
    return titles[base] ?? base.charAt(0).toUpperCase() + base.slice(1);
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0 relative">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-gray-800">
          {getPageTitle()}
        </h2>
      </div>

      <div className="flex items-center gap-6">
        {/* --- NOTIFICATION SECTION --- */}
        <div className="relative">
          <button 
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className={`relative p-2 rounded-full transition-all duration-200 ${
              isNotifOpen ? "bg-red-50 text-red-500" : "hover:bg-gray-100 text-gray-500"
            }`}
          >
            <Bell size={20} />
            <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white" />
          </button>

          {isNotifOpen && (
            <>
              {/* Overlay to close when clicking outside */}
              <div className="fixed inset-0 z-[40]" onClick={() => setIsNotifOpen(false)} />
              
              {/* The Dropdown Card */}
              <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-gray-100 z-[50] overflow-hidden">
                <div className="p-4 border-b border-gray-50 flex items-center justify-between bg-white">
                  <h3 className="text-sm font-bold text-gray-900">Notifications</h3>
                  <button className="text-[10px] font-bold text-red-500 uppercase tracking-tight hover:underline">
                    Mark all read
                  </button>
                </div>

                <div className="max-h-[320px] overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className={`p-4 flex gap-3 hover:bg-gray-50 transition cursor-pointer ${!n.read ? 'bg-red-50/20' : ''}`}>
                      <div className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${!n.read ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                        <MessageSquare size={16} />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-bold text-gray-800 leading-none mb-1">{n.title}</p>
                        <p className="text-[11px] text-gray-500 line-clamp-1">{n.desc}</p>
                        <div className="flex items-center gap-1 mt-2 text-[9px] text-gray-400">
                          <Clock size={10} /> {n.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full py-3 text-[11px] font-bold text-gray-400 hover:text-red-500 bg-gray-50/50 transition border-t border-gray-50">
                  View All Notifications
                </button>
              </div>
            </>
          )}
        </div>

        {/* --- PROFILE SECTION --- */}
        <div 
          className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-xl transition"
          onClick={() => navigate("/profile")}
        >
          <img
            src="https://i.pravatar.cc/32"
            alt="User"
            className="w-8 h-8 rounded-full object-cover border border-gray-200"
          />
          <div className="hidden sm:flex items-center gap-1">
            <span className="text-sm font-medium text-gray-700">Anita</span>
            <ChevronDown size={14} className="text-gray-400" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;