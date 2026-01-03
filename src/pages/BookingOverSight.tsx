import { useEffect, useMemo, useRef, useState } from "react";
import { Search, Filter, MoreVertical, ChevronLeft, ChevronRight, Check } from "lucide-react";

type Booking = {
  id: string;
  attendee: string;
  venue: string;
  date: string;
  guests: number;
  amount: string;
  status: "Complete" | "Pending" | "Cancelled";
  avatar?: string;
};

const seed: Booking[] = [
  { id: "BK002", attendee: "Neha Kumari", avatar: "https://i.pravatar.cc/40?img=1", venue: "Neha KKK Banquet H..", date: "Oct 15 · 07:00 PM", guests: 1200, amount: "Rs. 150,000", status: "Complete" },
  { id: "BK001", attendee: "Rajesh Kumar", avatar: "https://i.pravatar.cc/40?img=2", venue: "NJ J Marriage Garden", date: "Oct 10 · 08:10 PM", guests: 1000, amount: "Rs. 100,000", status: "Complete" },
  { id: "BK003", attendee: "Vikas Tiwari", avatar: "https://i.pravatar.cc/40?img=3", venue: "Royal Vista Banquet H..", date: "Oct 20 · 09:00 PM", guests: 1500, amount: "Rs. 160,000", status: "Pending" },
  { id: "BK004", attendee: "Amit Ranjan", avatar: "https://i.pravatar.cc/40?img=4", venue: "Ranchi Haveli Banquet", date: "Oct 07 · 08:10 PM", guests: 2000, amount: "Rs. 170,000", status: "Complete" },
  { id: "BK005", attendee: "Priya Sinha", avatar: "https://i.pravatar.cc/40?img=5", venue: "The Grand Horizon Ba..", date: "Oct 11 · 08:10 PM", guests: 1000, amount: "Rs. 180,000", status: "Cancelled" },
  { id: "BK006", attendee: "Aditi Nair", avatar: "https://i.pravatar.cc/40?img=6", venue: "Green Valley Celebrati..", date: "Oct 10 · 08:10 PM", guests: 2500, amount: "Rs. 190,000", status: "Pending" },
  { id: "BK007", attendee: "Deepak Sahu", avatar: "https://i.pravatar.cc/40?img=7", venue: "Golden Leaf Banquet..", date: "Oct 15 · 07:00 PM", guests: 1500, amount: "Rs. 200,000", status: "Complete" },
  { id: "BK008", attendee: "Arjun Mehta", avatar: "https://i.pravatar.cc/40?img=8", venue: "Harmony Palace Ranch..", date: "Oct 20 · 09:00 PM", guests: 2000, amount: "Rs. 210,000", status: "Complete" },
];

export default function BookingOverSight() {
  const [data, setData] = useState<Booking[]>(seed);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 10;

  // ⬇️ FILTER STATE ADDED
  const [statusFilter, setStatusFilter] = useState<"All" | "Complete" | "Pending" | "Cancelled">("All");
  const [filterOpen, setFilterOpen] = useState(false);

  // floating action menu
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [dropdownPosition, setDropdownPosition] = useState<{ x: number; y: number } | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
        setFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // 🔎 FILTER + SEARCH MERGE
  const filtered = useMemo(() => {
    let list = data;

    if (statusFilter !== "All") {
      list = list.filter((x) => x.status === statusFilter);
    }

    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (x) =>
          x.id.toLowerCase().includes(q) ||
          x.attendee.toLowerCase().includes(q) ||
          x.venue.toLowerCase().includes(q) ||
          x.date.toLowerCase().includes(q)
      );
    }
    return list;
  }, [data, statusFilter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const shown = filtered.slice((page - 1) * perPage, page * perPage);

  const setBookingStatus = (id: string, status: Booking["status"]) => {
    setData((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    setOpenMenuId(null);
  };

  const handleMenuToggle = (id: string, e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const menuWidth = 160;
    let x = rect.right - menuWidth;
    if (x < 8) x = rect.left;
    if (x + menuWidth > window.innerWidth) x = Math.max(8, window.innerWidth - menuWidth - 8);
    const y = rect.bottom + window.scrollY + 6;
    setDropdownPosition({ x, y });
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  const totalRevenue = data.reduce((s, b) => s + Number(b.amount.replace(/[^0-9]/g, "")), 0);
  const totalDeposits = 8340;
  const activeBookings = data.filter((d) => d.status === "Complete").length;
  const pendingIssues = data.filter((d) => d.status === "Pending").length;

  return (
    <div className="p-6 w-full overflow-auto">
      {/* === TOP METRIC CARDS (UNCHANGED) === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white border border-gray-200/100 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="bg-red-50 text-red-600 rounded-full w-10 h-10 flex items-center justify-center">₹</div>
            <div>
              <div className="text-xs text-gray-500">Total Revenue</div>
              <div className="text-xl font-semibold">Rs. {totalRevenue.toLocaleString()}/-</div>
              <div className="text-xs text-gray-400">Last Update: Oct 10, 2025</div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200/100 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="bg-red-50 text-red-600 rounded-full w-10 h-10 flex items-center justify-center">D</div>
            <div>
              <div className="text-xs text-gray-500">Total Deposits Collected</div>
              <div className="text-xl font-semibold">{totalDeposits.toLocaleString()}</div>
              <div className="text-xs text-gray-400">Last Update: Oct 10, 2025</div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200/100 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="bg-red-50 text-red-600 rounded-full w-10 h-10 flex items-center justify-center">B</div>
            <div>
              <div className="text-xs text-gray-500">Active Bookings</div>
              <div className="text-xl font-semibold">{activeBookings}</div>
              <div className="text-xs text-gray-400">Last Update: Oct 10, 2025</div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200/100 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="bg-red-50 text-red-600 rounded-full w-10 h-10 flex items-center justify-center">!</div>
            <div>
              <div className="text-xs text-gray-500">Pending Issues</div>
              <div className="text-xl font-semibold">{pendingIssues}</div>
              <div className="text-xs text-gray-400">Last Update: Oct 10, 2025</div>
            </div>
          </div>
        </div>
      </div>

      {/* === HEADER (search + filter) === */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-full bg-red-50 text-red-500">All</div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 border border-gray-200/100 rounded-lg px-3 py-1">
            <Search size={16} className="text-gray-500" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="outline-none text-sm" />
          </div>

          {/* 🔽 FILTER DROPDOWN */}
          <div className="relative">
            <button
              onClick={() => setFilterOpen((p) => !p)}
              className="flex items-center gap-2 border border-gray-200/100 px-3 py-1 rounded-lg text-sm hover:bg-gray-100"
            >
              <Filter size={16} /> Filter
            </button>

            {filterOpen && (
              <div
                className="absolute right-0 top-10 bg-white border border-gray-200 rounded-lg shadow-md w-44 z-50"
              >
                {(["All", "Complete", "Pending", "Cancelled"] as const).map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setStatusFilter(item);
                      setFilterOpen(false);
                      setPage(1);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-sm"
                  >
                    {statusFilter === item && <Check size={14} className="text-red-500" />} {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* === TABLE (unchanged) === */}
      <div className="overflow-auto bg-white border border-gray-200/100 rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 border border-gray-200/100">
            <tr>
              <th className="px-4 py-3"><input type="checkbox" /></th>
              <th className="px-4 py-3 text-left">Booking ID</th>
              <th className="px-4 py-3 text-left">Attendee Name</th>
              <th className="px-4 py-3 text-left">Venu Name</th>
              <th className="px-4 py-3 text-left">Date & Time</th>
              <th className="px-4 py-3 text-left">Guest</th>
              <th className="px-4 py-3 text-left">Amount</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((b) => (
              <tr key={b.id} className="border border-gray-200/100 last:border-b-0 hover:bg-gray-50">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3">{b.id}</td>
                <td className="px-4 py-3 flex items-center gap-3">
                  <img src={b.avatar} className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <div className="font-medium">{b.attendee}</div>
                  </div>
                </td>
                <td className="px-4 py-3">{b.venue}</td>
                <td className="px-4 py-3">{b.date}</td>
                <td className="px-4 py-3">{b.guests}</td>
                <td className="px-4 py-3">{b.amount}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      b.status === "Complete"
                        ? "bg-green-100 text-green-700"
                        : b.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {b.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <button onClick={(e) => handleMenuToggle(b.id, e)} className="p-1 rounded hover:bg-gray-100">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={9} className="text-center py-6 text-gray-400">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* === FLOATING ACTION MENU === */}
      {openMenuId && dropdownPosition && (
        <div
          ref={menuRef}
          className="fixed bg-white border border-gray-200/100 rounded-lg shadow-md text-sm w-40 py-1 z-50"
          style={{ top: dropdownPosition.y, left: dropdownPosition.x }}
        >
          <button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => alert("View " + openMenuId)}>
            View
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => setBookingStatus(openMenuId!, "Complete")}>
            Mark Complete
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => setBookingStatus(openMenuId!, "Cancelled")}>
            Cancel Booking
          </button>
        </div>
      )}

      {/* === FOOTER === */}
      <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
        <div>
          Showing {Math.min((page - 1) * perPage + 1, filtered.length)} to{" "}
          {Math.min(page * perPage, filtered.length)} out of {filtered.length} records
        </div>

        <div className="flex items-center gap-2">
          <button disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="h-8 w-8 border rounded-full flex items-center justify-center">
            <ChevronLeft size={16} />
          </button>
          <div className="h-8 w-8 border border-gray-200/100 rounded-full flex items-center justify-center bg-gray-800 text-white">{page}</div>
          <button disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="h-8 w-8 border rounded-full flex items-center justify-center">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
