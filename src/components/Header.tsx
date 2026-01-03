import React from "react";
import { Bell, ChevronDown } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Dynamic Title Logic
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
      const subLabel = contentTitles[sub] ?? (sub.charAt(0).toUpperCase() + sub.slice(1));
      return `Content Management / ${subLabel}`;
    }

    const titles: Record<string, string> = {
      dashboard: 'Dashboard',
      venues: 'Venues',
      bookings: 'Bookings',
      categories: 'Categories',
      attendees: 'Attendees',
      settings: 'Settings',
      profile: 'Profile',
    };
    return titles[base] ?? base.charAt(0).toUpperCase() + base.slice(1);
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-gray-800">
          {getPageTitle()}
        </h2>
      </div>

      <div className="flex items-center gap-6">
        {/* Notification */}
        <button className="relative p-1 hover:bg-gray-50 rounded-full transition">
          <Bell size={20} className="text-gray-500" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full border-2 border-white" />
        </button>

        {/* Profile */}
        <div 
          className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition"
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