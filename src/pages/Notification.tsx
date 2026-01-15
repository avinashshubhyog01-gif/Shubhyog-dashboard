import { useState } from "react";
import { 
  Bell, 
  CheckCheck, 
  Trash2, 
  Search, 
  MoreVertical, 
  Filter,
  MessageCircle,
  Heart,
  Settings
} from "lucide-react";

interface Notification {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
  read: boolean;
  type: "message" | "like" | "system";
  initials: string;
  color: string;
}

const initialNotifications: Notification[] = [
  {
    id: "1",
    user: "Rahul Sharma",
    action: "commented on your venue",
    target: "NJJ Marriage Garden",
    time: "2 mins ago",
    read: false,
    type: "message",
    initials: "RS",
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: "2",
    user: "Priya Singh",
    action: "liked your update on",
    target: "Royal Heritage",
    time: "1 hour ago",
    read: false,
    type: "like",
    initials: "PS",
    color: "bg-pink-100 text-pink-600",
  },
  {
    id: "3",
    user: "System",
    action: "Your subscription was",
    target: "Successfully Renewed",
    time: "5 hours ago",
    read: true,
    type: "system",
    initials: "SY",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    id: "4",
    user: "Amit Kumar",
    action: "sent you a message regarding",
    target: "Booking #4421",
    time: "Yesterday",
    read: true,
    type: "message",
    initials: "AK",
    color: "bg-purple-100 text-purple-600",
  },
];

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeTab, setActiveTab] = useState("All");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const deleteNotif = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === "Unread") return !n.read;
    return true;
  });

  return (
    <div className="flex-1 bg-gray-50/50 min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        
        {/* TOP HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Notification Center</h1>
            <p className="text-gray-500 text-sm mt-1">
              You have <span className="text-red-500 font-bold">{unreadCount} unread</span> notifications.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={markAllRead}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all shadow-sm"
            >
              <CheckCheck size={18} className="text-emerald-500" />
              Mark all as read
            </button>
            <button className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-500 hover:text-gray-700 shadow-sm">
              <Settings size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* LEFT SIDEBAR FILTERS */}
          <div className="lg:col-span-1 space-y-2">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-2xl text-sm focus:ring-2 focus:ring-red-100 focus:border-red-400 outline-none transition-all"
              />
            </div>

            {["All", "Unread", "Archive", "System"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                  activeTab === tab 
                    ? "bg-red-500 text-white shadow-lg shadow-red-100" 
                    : "text-gray-500 hover:bg-white hover:text-gray-700"
                }`}
              >
                <div className="flex items-center gap-3">
                  {tab === "All" && <Bell size={18} />}
                  {tab === "Unread" && <Filter size={18} />}
                  {tab === "Archive" && <CheckCheck size={18} />}
                  {tab === "System" && <Settings size={18} />}
                  {tab}
                </div>
                {tab === "Unread" && unreadCount > 0 && (
                  <span className={`px-2 py-0.5 rounded-lg text-[10px] ${activeTab === tab ? "bg-white text-red-500" : "bg-red-100 text-red-500"}`}>
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* MAIN NOTIFICATION LIST */}
          <div className="lg:col-span-3 space-y-4">
            {filteredNotifications.length > 0 ? (
              <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden">
                <div className="divide-y divide-gray-50">
                  {filteredNotifications.map((n) => (
                    <div
                      key={n.id}
                      className={`group relative flex items-start gap-5 p-6 transition-all cursor-pointer ${
                        !n.read ? "bg-red-50/20" : "bg-white"
                      } hover:bg-gray-50/80`}
                    >
                      {/* Modern Avatar with Type Icon */}
                      <div className="relative">
                        <div className={`h-14 w-14 rounded-2xl flex-shrink-0 flex items-center justify-center font-bold text-lg ${n.color}`}>
                          {n.initials}
                        </div>
                        <div className="absolute -bottom-1 -right-1 p-1 bg-white rounded-lg shadow-sm border border-gray-100">
                          {n.type === "message" && <MessageCircle size={12} className="text-blue-500" />}
                          {n.type === "like" && <Heart size={12} className="text-pink-500" />}
                          {n.type === "system" && <Settings size={12} className="text-emerald-500" />}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <p className="text-[15px] text-gray-700 leading-relaxed max-w-[90%]">
                            <span className="font-black text-gray-900">{n.user}</span> {n.action}{" "}
                            <span className="font-bold text-gray-900">"{n.target}"</span>
                          </p>
                          <button className="text-gray-300 hover:text-gray-600 transition-colors">
                            <MoreVertical size={18} />
                          </button>
                        </div>
                        
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{n.time}</span>
                          {!n.read && (
                            <span className="flex items-center gap-1.5 px-2 py-0.5 bg-red-100 text-red-600 text-[10px] font-bold rounded-md uppercase">
                              <span className="h-1 w-1 bg-red-500 rounded-full animate-pulse" />
                              New
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Action Overlay */}
                      <div className="absolute right-6 bottom-6 opacity-0 group-hover:opacity-100 transition-all flex gap-2">
                        <button 
                          onClick={(e) => { e.stopPropagation(); deleteNotif(n.id); }}
                          className="p-2 bg-white border border-gray-100 rounded-xl text-red-400 hover:text-red-600 hover:shadow-md transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-[2.5rem] border border-gray-100 p-20 flex flex-col items-center justify-center text-center">
                <div className="h-24 w-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                  <Bell size={40} className="text-gray-200" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">No notifications yet</h3>
                <p className="text-gray-500 max-w-xs mt-2">
                  When you get notifications about your venues or bookings, they'll show up here.
                </p>
              </div>
            )}
            
            {/* PAGINATION OR LOAD MORE */}
            {filteredNotifications.length > 0 && (
              <button className="w-full py-4 text-sm font-bold text-gray-400 hover:text-red-500 transition-colors bg-white/50 rounded-2xl border border-dashed border-gray-200">
                Load older notifications
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}