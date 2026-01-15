import { useEffect, useState } from "react";
import { fetchDashboardStats } from "../services/dashboardService";
import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import BookingTable from "../components/BookingTable";
import EventCalendar from "../components/EventCalender";
import AllVenues from "../components/AllVenues";
import UserTable from "../components/UserTable"; 
import { useAuth } from "../context/AuthContext";
import {
  TrendingUp,
  MapPin,
  CalendarCheck,
  Users,
  ChevronDown,
  Download,
  Check,
  X,
  FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

type DashboardStats = {
  totalRevenue: number;
  totalVenues: number;
  totalBookings: number;
  guestCount: number;
  lastUpdated: string;
};

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { role } = useAuth();

  /* ---------------- BACKEND STATS STATE ---------------- */

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);

  /* ---------------- DOWNLOAD STATES ---------------- */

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

  /* ---------------- ROLE CHECK ---------------- */

  const rawRole = role ?? localStorage.getItem("role") ?? "banquetadmin";
  const isSuperAdmin = String(rawRole).toLowerCase().includes("super");

  /* ---------------- FETCH DASHBOARD STATS ---------------- */

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await fetchDashboardStats();
        setStats(data);
      } catch (err) {
        console.error("Failed to load dashboard stats:", err);
      } finally {
        setStatsLoading(false);
      }
    };

    loadStats();
  }, []);

  /* ---------------- LOADING STATE ---------------- */

  if (statsLoading) {
    return (
      <div className="p-6 text-gray-500 font-medium">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 relative min-h-screen">
      {/* WELCOME SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
            Hello, Anita
          </h1>
          <p className="text-sm text-gray-500 font-medium italic">
            Welcome back! Here's the latest pulse of your venues.
          </p>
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
            {isDownloading ? (
              <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <Download size={16} />
            )}
            {isDownloading ? "Preparing..." : "Download Report"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT SECTION */}
        <section className="lg:col-span-2 space-y-6 min-w-0">
          {/* STAT CARDS (BACKEND DRIVEN) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard
              title="Total Revenue"
              value={`₹${stats?.totalRevenue ?? 0}`}
              icon={TrendingUp}
              lastUpdated={stats?.lastUpdated ?? "--"}
            />
            <StatCard
              title="Total Venues"
              value={String(stats?.totalVenues ?? 0)}
              icon={MapPin}
              lastUpdated={stats?.lastUpdated ?? "--"}
            />
            <StatCard
              title="Total Bookings"
              value={String(stats?.totalBookings ?? 0)}
              icon={CalendarCheck}
              lastUpdated={stats?.lastUpdated ?? "--"}
            />
            <StatCard
              title="Guest Count"
              value={String(stats?.guestCount ?? 0)}
              icon={Users}
              lastUpdated={stats?.lastUpdated ?? "--"}
            />
          </div>

          <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm">
            <RevenueChart />
          </div>

          {/* USER MANAGEMENT (SUPER ADMIN ONLY) */}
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
              </div>
            </div>
          )}

          {/* BOOKINGS */}
          <div className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm">
            <div className="overflow-x-auto p-2">
              <BookingTable />
            </div>
          </div>
        </section>

        {/* RIGHT PANEL */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-white border border-gray-100 rounded-[2rem] p-2 shadow-sm">
            <EventCalendar />
          </div>
          <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm">
            <AllVenues />
          </div>
        </aside>
      </div>

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-6 bg-gray-900/30 backdrop-blur-md">
          <div className="bg-white rounded-[3.5rem] p-10 shadow-2xl border border-white max-w-sm w-full text-center relative overflow-hidden">
            <button
              onClick={() => setShowSuccess(false)}
              className="absolute top-8 right-8 text-gray-300 hover:text-gray-900"
            >
              <X size={20} />
            </button>

            <div className="mx-auto w-24 h-24 mb-6 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl border-4 border-white">
              <Check size={40} strokeWidth={3} />
            </div>

            <h3 className="text-3xl font-black text-gray-900 mb-2">
              Success!
            </h3>
            <p className="text-gray-500 text-sm mb-8 font-medium">
              Your report is ready and downloaded.
            </p>

            <div className="bg-red-50 rounded-3xl p-5 flex items-center gap-4 mb-8 border border-red-100 text-left">
              <div className="bg-white p-3 rounded-2xl shadow-sm text-red-500">
                <FileText size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-800">
                  Report_Jan_2026.pdf
                </p>
                <p className="text-[11px] text-red-400 font-bold">
                  2.4 MB • COMPLETE
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowSuccess(false)}
              className="w-full py-4 bg-gray-900 text-white rounded-2xl text-sm font-black hover:bg-red-500"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
