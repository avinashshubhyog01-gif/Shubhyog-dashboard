import { useState } from "react";
import { Bell, CheckCheck, MessageSquare, Heart, Star, Trash2, X } from "lucide-react";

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
];

export default function NotificationPopover() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeTab, setActiveTab] = useState("All");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const deleteNotif = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  return (
    <div className="relative inline-block">
      {/* TRIGGER BUTTON (The one from your header) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative p-2 rounded-full transition-all duration-200 ${
          isOpen ? "bg-gray-100 scale-110" : "hover:bg-gray-50"
        }`}
      >
        <Bell size={22} className={isOpen ? "text-red-500" : "text-gray-500"} />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 h-3 w-3 bg-red-500 rounded-full border-2 border-white animate-pulse" />
        )}
      </button>

      {/* DROPDOWN CARD */}
      {isOpen && (
        <>
          {/* Invisible backdrop to close on click outside */}
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />

          <div className="absolute right-0 mt-3 w-96 bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 z-50 overflow-hidden transform origin-top-right transition-all">
            
            {/* Header */}
            <div className="p-5 border-b border-gray-50 bg-white/80 backdrop-blur-md sticky top-0 z-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Notifications</h3>
                <button 
                  onClick={markAllRead}
                  className="text-xs font-semibold text-red-500 hover:text-red-600 flex items-center gap-1 transition"
                >
                  <CheckCheck size={14} /> Mark all read
                </button>
              </div>

              {/* Tabs */}
              <div className="flex gap-4">
                {["All", "Unread", "Archive"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-xs font-bold pb-1 transition-all border-b-2 ${
                      activeTab === tab 
                        ? "border-red-500 text-red-500" 
                        : "border-transparent text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Notification List */}
            <div className="max-h-[400px] overflow-y-auto scrollbar-hide">
              {notifications.length > 0 ? (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`group relative flex items-start gap-4 p-4 transition-colors cursor-pointer border-l-4 ${
                      n.read 
                        ? "bg-white border-transparent" 
                        : "bg-red-50/30 border-red-500"
                    } hover:bg-gray-50`}
                  >
                    {/* Avatar Icon */}
                    <div className={`h-11 w-11 rounded-2xl flex-shrink-0 flex items-center justify-center font-bold text-sm ${n.color}`}>
                      {n.initials}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pr-4">
                      <p className="text-sm text-gray-800 leading-snug">
                        <span className="font-bold">{n.user}</span> {n.action}{" "}
                        <span className="font-semibold text-gray-900">"{n.target}"</span>
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] text-gray-400 font-medium">{n.time}</span>
                        {!n.read && <span className="h-1.5 w-1.5 bg-red-500 rounded-full" />}
                      </div>
                    </div>

                    {/* Delete Button (Visible on Hover) */}
                    <button 
                      onClick={(e) => { e.stopPropagation(); deleteNotif(n.id); }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 p-2 text-gray-300 hover:text-red-500 transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              ) : (
                <div className="py-20 flex flex-col items-center justify-center text-gray-400">
                  <div className="p-4 bg-gray-50 rounded-full mb-3">
                    <Bell size={32} className="opacity-20" />
                  </div>
                  <p className="text-sm font-medium">All caught up!</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <button className="w-full py-4 text-center text-xs font-bold text-gray-500 bg-gray-50 border-t border-gray-100 hover:text-red-500 transition">
              View All Notifications
            </button>
          </div>
        </>
      )}
    </div>
  );
}