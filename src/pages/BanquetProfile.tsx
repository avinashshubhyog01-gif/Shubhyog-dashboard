import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Trash2,
  Ban,
  MoreVertical,
  CheckCircle,
  XCircle,
} from "lucide-react";
import {
  getBanquetProfile,
  updateBanquetStatus,
  deleteBanquet,
} from "../services/banquetProfileService";

/* ---------------- TYPES ---------------- */
interface PaymentHistory {
  amount: string;
  date: string;
  type: string;
  status: string;
}

interface ProfileData {
  id: string;
  name: string;
  status: "Approved" | "Pending" | "Reject";
  email: string;
  phone: string;
  venue: string;
  location: string;
  avatar: string;
  images: string[];
  history: PaymentHistory[];
}

/* ---------------- TEMP STATIC DATA ---------------- */
/* (Payment history & images will be replaced later with bookings API) */
const staticImages = [
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1497366216548-37526070297c",
];

const staticHistory: PaymentHistory[] = [
  { amount: "Rs. 100,000", date: "Oct 10 · 07:00 PM", type: "UPI", status: "Completed" },
  { amount: "Rs. 120,000", date: "Oct 11 · 08:10 PM", type: "Credit Card", status: "Completed" },
  { amount: "Rs. 105,000", date: "Oct 12 · 07:00 PM", type: "RTGS", status: "Completed" },
];

export default function BanquetProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [data, setData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  /* ---------------- LOAD PROFILE ---------------- */
  useEffect(() => {
    if (!id) return;

    const loadProfile = async () => {
      try {
        const res = await getBanquetProfile(id);

        setData({
          id: res._id,
          name: res.owner,
          status: res.status,
          email: res.email,
          phone: res.phone,
          venue: res.venue,
          location: "Ranchi, Jharkhand", // until location field exists
          avatar: res.avatar || "https://i.pravatar.cc/100",
          images: staticImages,
          history: staticHistory,
        });
      } catch (err: any) {
        alert(err.message || "Failed to load profile");
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [id, navigate]);

  /* ---------------- CLOSE MENU ---------------- */
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ---------------- MAP ---------------- */
  const openMap = () => {
    const address = encodeURIComponent(data?.location || "");
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, "_blank");
  };

  /* ---------------- STATUS UPDATE ---------------- */
  const handleStatusUpdate = async (newStatus: "Approved" | "Reject" | "Pending") => {
    if (!id || !data) return;

    try {
      const updated = await updateBanquetStatus(id, newStatus);
      setData({ ...data, status: updated.status });
      setShowMenu(false);
    } catch (err: any) {
      alert(err.message || "Failed to update status");
    }
  };

  /* ---------------- DELETE ---------------- */
  const handleDelete = async () => {
    if (!id) return;

    if (!window.confirm("Are you sure you want to delete this profile?")) return;

    try {
      await deleteBanquet(id);
      alert("Banquet deleted successfully");
      navigate("/banquet-management");
    } catch (err: any) {
      alert(err.message || "Failed to delete banquet");
    }
  };

  if (loading || !data) {
    return <div className="p-6 text-gray-500">Loading profile...</div>;
  }

  return (
    <div className="p-4 md:p-6 w-full max-w-7xl mx-auto">

      {/* HEADER ACTIONS */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            onClick={() => handleStatusUpdate("Pending")}
            className="flex items-center gap-2 bg-amber-50 text-amber-600 px-4 py-2 rounded-lg text-sm font-medium border border-amber-100 hover:bg-amber-100 transition"
          >
            <Ban size={16} /> Suspend
          </button>

          <button
            onClick={handleDelete}
            className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium border border-red-100 hover:bg-red-100 transition"
          >
            <Trash2 size={16} /> Delete
          </button>

          {/* 3-Dot Menu */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 hover:bg-gray-100 rounded-lg border border-gray-200 transition text-gray-600"
            >
              <MoreVertical size={20} />
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                <button
                  onClick={() => handleStatusUpdate("Approved")}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition text-left"
                >
                  <CheckCircle size={16} className="text-green-500" /> Approve Profile
                </button>
                <button
                  onClick={() => handleStatusUpdate("Reject")}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-gray-50 transition text-left"
                >
                  <XCircle size={16} /> Reject Profile
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT CARD */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-4 shadow-sm h-fit">
          <div className="flex flex-col items-center text-center">
            <img
              src={data.avatar}
              alt={data.name}
              className="w-24 h-24 rounded-full mb-3 border-2 border-gray-100 shadow-sm"
            />
            <h3 className="font-semibold text-lg text-gray-800">{data.name}</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              data.status === "Approved"
                ? "bg-green-100 text-green-700"
                : data.status === "Pending"
                ? "bg-amber-100 text-amber-700"
                : "bg-red-100 text-red-700"
            }`}>
              {data.status}
            </span>
          </div>

          <div className="mt-2 space-y-3 text-sm text-gray-600">
            <div className="flex items-center gap-3"><Mail size={16} className="text-gray-400" /> {data.email}</div>
            <div className="flex items-center gap-3"><Phone size={16} className="text-gray-400" /> {data.phone}</div>
            <div className="flex items-center gap-3"><MapPin size={16} className="text-gray-400" /> {data.location}</div>
          </div>

          <hr className="border-gray-100" />

          <div className="text-gray-600 text-sm leading-relaxed">
            <p className="font-medium text-gray-800 mb-1">About Venue</p>
            Elevate your celebrations to the royal standard. Our magnificent halls and bespoke service create unforgettable events.
          </div>

          <div className="mt-2">
            <p className="text-sm font-medium mb-2 text-gray-800">Location Details</p>
            <div
              className="relative group cursor-pointer border border-gray-200 rounded-lg overflow-hidden"
              onClick={openMap}
            >
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b"
                className="w-full h-32 object-cover"
              />
              <div className="absolute inset-0 bg-black/5 flex items-center justify-center group-hover:bg-black/10 transition">
                <span className="bg-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 shadow-lg">
                  <ExternalLink size={12} /> View Interactive Map
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Venue ${i}`}
                className="h-48 w-full object-cover rounded-xl shadow-sm border border-gray-100"
              />
            ))}
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 font-semibold text-gray-800">
              Payment History
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-gray-600">
                <thead className="bg-gray-50 text-gray-500 uppercase text-[11px] tracking-wider">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold">Amount</th>
                    <th className="px-6 py-3 text-left font-semibold">Booking Date</th>
                    <th className="px-6 py-3 text-left font-semibold">Method</th>
                    <th className="px-6 py-3 text-left font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {data.history.map((h, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 font-medium text-gray-900">{h.amount}</td>
                      <td className="px-6 py-4">{h.date}</td>
                      <td className="px-6 py-4">{h.type}</td>
                      <td className="px-6 py-4">
                        <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-medium">
                          {h.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
