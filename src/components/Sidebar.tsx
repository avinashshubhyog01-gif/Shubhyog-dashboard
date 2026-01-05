import React from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Building2, 
  CalendarCheck, 
  Layers, 
  Users, 
  Settings, 
  HelpCircle, 
  LogOut 
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

// Define the interface for Props
interface SidebarProps {
  closeSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ closeSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { role, setRole } = useAuth();

  // Normalize role value
  const rawRole = role ?? localStorage.getItem('role') ?? localStorage.getItem('userRole') ?? 'banquetadmin';
  const normalizedRole = String(rawRole).toLowerCase().includes('super') ? 'superadmin' : 'banquetadmin';

  // Helper to close sidebar when clicking links on mobile devices
  const handleLinkClick = () => {
    if (window.innerWidth < 1024) { // 1024px is the 'lg' breakpoint in Tailwind
      closeSidebar();
    }
  };

  const contentSub = [
    { label: "Banner Management", path: "/content-management/banner" },
    { label: "Category Management", path: "/content-management/categories" },
    { label: "Logo & Icon Manager", path: "/content-management/logo-icon" },
  ];

  const menu = normalizedRole === 'superadmin' 
    ? [
        { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
        { label: "Banquet Management", icon: Building2, path: "/banquet-management" },
        { label: "User Management", icon: Users, path: "/users" },
        { label: "Booking Oversight", icon: CalendarCheck, path: "/booking-oversight" },
        { label: "Content Management", icon: Layers, path: "/content-management" },
      ]
    : [
        { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
        { label: "Venues", icon: Building2, path: "/venues" },
        { label: "Bookings", icon: CalendarCheck, path: "/bookings" },
        { label: "Categories", icon: Layers, path: "/categories" },
        { label: "Attendees", icon: Users, path: "/attendees" },
      ];

  return (
    <aside className="w-[260px] h-full bg-white border-r border-gray-200 flex flex-col justify-between shadow-sm">
      <div>
        {/* Logo Section */}
        <div className="h-[64px] flex items-center px-6">
          <img
            src="/shubhyog-logo-black.svg"
            alt="Shubhyog Logo"
            className="h-10 object-contain"
          />
        </div>

        {/* Search Input */}
        <div className="px-4 mb-4">
          <input
            placeholder="Search"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-400"
          />
        </div>

        {/* Navigation Menu */}
        <nav className="px-2 space-y-1">
          {menu.map((item) => {
            // Check if this item is the Content Management dropdown
            if (item.path === "/content-management") {
              const isOpen = location.pathname.startsWith("/content-management");
              return (
                <div key={item.label}>
                  <NavLink
                    to={item.path}
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition
                      ${isActive ? "bg-red-50 text-red-500 font-medium" : "text-gray-600 hover:bg-gray-100"}`
                    }
                  >
                    <item.icon size={18} />
                    {item.label}
                  </NavLink>

                  {/* Nested Sub-items */}
                  {isOpen && (
                    <div className="pl-8 mt-1 flex flex-col gap-1">
                      {contentSub.map((s) => (
                        <NavLink
                          to={s.path}
                          key={s.path}
                          onClick={handleLinkClick}
                          className={({ isActive }) => 
                            `text-sm px-3 py-1 rounded-lg transition ${
                              isActive ? 'bg-red-50 text-red-500 font-medium' : 'text-gray-600 hover:bg-gray-100'
                            }`
                          }
                        >
                          {s.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            // Standard Menu Items
            return (
              <NavLink
                to={item.path}
                key={item.label}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition
                  ${isActive ? "bg-red-50 text-red-500 font-medium" : "text-gray-600 hover:bg-gray-100"}`
                }
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer Section */}
      <div className="px-4 py-4 space-y-3 text-sm border-t border-gray-100">
        <NavLink
          to="/settings"
          onClick={handleLinkClick}
          className={({ isActive }) => 
            `flex items-center gap-2 transition ${isActive ? "text-red-500" : "text-gray-500 hover:text-gray-700"}`
          }
        >
          <Settings size={16} /> Settings
        </NavLink>

        {/* Conditional Help Center for Banquet Admin */}
        {normalizedRole === 'banquetadmin' && (
          <a 
            href="tel:+916388295592" 
            onClick={handleLinkClick}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition"
          >
            <HelpCircle size={16} /> Help Center
          </a>
        )}

        <button
          onClick={() => {
            setRole(null);
            localStorage.removeItem('authToken');
            localStorage.removeItem('userRole');
            localStorage.removeItem('role');
            navigate('/');
          }}
          className="flex items-center gap-2 text-red-500 cursor-pointer w-full text-left font-medium hover:opacity-80 transition"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;