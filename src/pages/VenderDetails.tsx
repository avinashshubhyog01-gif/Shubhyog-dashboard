import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Ban,
  Trash2,
} from "lucide-react";
import {
  getAccountProfile,
  updateAccountStatus,
} from "../services/accountService";

/* ---------------- TYPES (BACKEND-DRIVEN) ---------------- */
type AccountProfile = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  venue?: string;
  avatar?: string;
  status: "Active" | "Suspend";
  role: "vendor" | "customer" | "superadmin";
};

/* ---------------- COMPONENT ---------------- */
export default function VendorDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<AccountProfile | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  /* ---------------- FETCH PROFILE ---------------- */
  useEffect(() => {
    if (!id) return;

    getAccountProfile(id)
      .then((res) => setProfile(res.data)) // ✅ FIXED
      .catch((err) => {
        console.error("Profile load error:", err);
        navigate(-1);
      });
  }, [id, navigate]);

  /* ---------------- STATUS UPDATE ---------------- */
  const changeStatus = async (status: "Active" | "Suspend") => {
    if (!profile) return;
    try {
      await updateAccountStatus(profile._id, status);
      setProfile({ ...profile, status });
    } catch (err) {
      console.error("Status update failed:", err);
    }
  };

  if (!profile) {
    return (
      <div className="p-6 text-gray-400 text-sm">
        Loading profile…
      </div>
    );
  }

  /* ---------------- UI ---------------- */
  return (
    <div className="p-6 w-full max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="flex items-center gap-3">
          {profile.status === "Active" ? (
            <button
              onClick={() => changeStatus("Suspend")}
              className="flex items-center gap-2 bg-amber-50 text-amber-600 px-4 py-2 rounded-lg border border-gray-200/100 hover:bg-amber-100 transition"
            >
              <Ban size={16} /> Suspend
            </button>
          ) : (
            <button
              onClick={() => changeStatus("Active")}
              className="flex items-center gap-2 bg-green-50 text-green-600 px-4 py-2 rounded-lg border border-gray-200/100 hover:bg-green-100 transition"
            >
              Activate
            </button>
          )}

          <button
            onClick={() => alert("Delete API can be added later")}
            className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg border border-gray-200/100 hover:bg-red-100 transition"
          >
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT PANEL */}
        <div className="bg-white border border-gray-200/100 rounded-xl p-5 shadow-sm">
          {/* Banner */}
          <div className="h-28 rounded-xl bg-gradient-to-r from-orange-400 to-red-500 relative mb-12">
            <img
              src={profile.avatar || "https://i.pravatar.cc/100"}
              className="absolute -bottom-10 left-6 w-20 h-20 rounded-full border border-gray-200/100 bg-white"
              alt={profile.name}
            />
          </div>

          {/* Info */}
          <h3 className="font-semibold text-lg mt-6">
            {profile.name}
            <span
              className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                profile.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {profile.status}
            </span>
          </h3>

          <div className="mt-3 space-y-2 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Mail size={14} /> {profile.email}
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} /> {profile.phone}
            </div>
            {profile.venue && (
              <div className="flex items-center gap-2">
                <MapPin size={14} /> {profile.venue}
              </div>
            )}
          </div>

          <hr className="my-4" />

          <p className="text-sm text-gray-500">
            Vendor profile managed by admin. All actions are logged
            internally.
          </p>

          <div className="mt-4 border border-gray-200/100 rounded-lg overflow-hidden">
            <div className="h-32 bg-gray-100 flex items-center justify-center text-xs text-gray-400">
              Map unavailable
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="lg:col-span-2 space-y-6">
          {/* GALLERY PLACEHOLDER */}
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-48 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 text-sm"
              >
                Image
              </div>
            ))}
          </div>

          {/* HISTORY */}
          <div className="bg-white border border-gray-200/100 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border border-gray-200/100 font-semibold">
              History
            </div>

            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-6 py-3 text-left">Amount</th>
                  <th className="px-6 py-3 text-left">Booking Date</th>
                  <th className="px-6 py-3 text-left">Type</th>
                  <th className="px-6 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    colSpan={4}
                    className="text-center py-8 text-gray-400"
                  >
                    No history available
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
