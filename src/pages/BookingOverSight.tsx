import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Filter,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import {
  fetchBookingOversight,
  updateBookingStatus,
} from "../services/bookingOversightService";

/* ================= TYPES ================= */
/**
 * UI STATUS (what UI shows)
 */
// UI sees this
type UIStatus = "Complete" | "Pending" | "Cancelled";

// Backend stores this
type DBStatus = "Completed" | "Pending" | "Cancelled";

type StatusFilter = "All" | UIStatus;
const uiToDbStatus = (status: UIStatus): DBStatus => {
  if (status === "Complete") return "Completed";
  return status;
};


type Booking = {
  id: string; // Mongo _id
  attendee: string;
  venue: string;
  date: string;
  guests: number;
  amount: string;
  status: UIStatus;
  avatar: string;
};

export default function BookingOverSight() {
  const [data, setData] = useState<Booking[]>([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const perPage = 10;

  /* FILTER */
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("All");
  const [filterOpen, setFilterOpen] = useState(false);

  /* ACTION MENU */
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [dropdownPosition, setDropdownPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const menuRef = useRef<HTMLDivElement | null>(null);

  /* ================= FETCH BOOKINGS ================= */
  useEffect(() => {
    fetchBookingOversight({
      page,
      limit: perPage,
      status: statusFilter === "All" ? undefined : statusFilter,
      search: query || undefined,
    })
      .then((res) => {
        const mapped: Booking[] = res.data.map((b: any) => ({
          id: b._id,
          attendee: b.attendee ?? "—",
          venue: b.venue ?? "—",
          date: b.date ?? "—",
          guests: Number(b.guests) || 0,
          amount: b.amount ?? "Rs. 0",
          status: b.status as UIStatus, // ✅ backend already sends "Complete"
          avatar:
            b.avatar ??
            "https://ui-avatars.com/api/?name=Guest&background=random",
        }));

        setData(mapped);
        setTotal(res.pagination?.total || 0);
      })
      .catch((err) => {
        console.error("Booking oversight fetch failed:", err);
        setData([]);
        setTotal(0);
      });
  }, [page, statusFilter, query]);

  /* ================= CLOSE MENUS ================= */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ================= PAGINATION ================= */
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const shown = useMemo(() => data, [data]);

  /* ================= ACTIONS ================= */
  const setBookingStatusAction = async (
    id: string,
    status: UIStatus
  ) => {
    try {
      // ✅ map UI → service safely
      await updateBookingStatus(id, status);

      setData((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status } : b))
      );
      setOpenMenuId(null);
    } catch (err) {
      console.error("Status update failed:", err);
      alert("Failed to update booking status");
    }
  };

  const handleMenuToggle = (id: string, e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const menuWidth = 160;

    let x = rect.right - menuWidth;
    if (x < 8) x = rect.left;
    if (x + menuWidth > window.innerWidth) {
      x = Math.max(8, window.innerWidth - menuWidth - 8);
    }

    const y = rect.bottom + window.scrollY + 6;
    setDropdownPosition({ x, y });
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  /* ================= METRICS ================= */
  const totalRevenue = data.reduce(
    (s, b) => s + Number(b.amount.replace(/[^0-9]/g, "")),
    0
  );
  const totalDeposits = 8340;
  const activeBookings = data.filter(
    (d) => d.status === "Complete"
  ).length;
  const pendingIssues = data.filter(
    (d) => d.status === "Pending"
  ).length;

  /* ================= UI ================= */
  return (
    <div className="p-6 w-full overflow-auto">
      {/* === METRICS === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          ["₹", "Total Revenue", `Rs. ${totalRevenue.toLocaleString()}/-`],
          ["D", "Total Deposits Collected", totalDeposits.toLocaleString()],
          ["B", "Active Bookings", activeBookings],
          ["!", "Pending Issues", pendingIssues],
        ].map(([icon, label, value]) => (
          <div key={label} className="bg-white border border-gray-200/100 rounded-xl p-4">
            <div className="flex gap-3">
              <div className="bg-red-50 text-red-600 w-10 h-10 flex items-center justify-center rounded-full">
                {icon}
              </div>
              <div>
                <div className="text-xs text-gray-500">{label}</div>
                <div className="text-xl font-semibold">{value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* === HEADER === */}
      <div className="flex justify-between mb-4">
        <div className="px-3 py-1 rounded-full bg-red-50 text-red-500">
          {statusFilter}
        </div>

        <div className="flex gap-3">
          <div className="flex items-center gap-2 border border-gray-200/100 rounded-lg px-3 py-1">
            <Search size={16} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="outline-none text-sm"
            />
          </div>

          <div className="relative">
            <button
              onClick={() => setFilterOpen((p) => !p)}
              className="flex items-center gap-2 border border-gray-200/100 px-3 py-1 rounded-lg text-sm"
            >
              <Filter size={16} /> Filter
            </button>

            {filterOpen && (
              <div className="absolute right-0 top-10 bg-white border border-gray-200/100 rounded-lg shadow w-44 z-50">
                {(["All", "Complete", "Pending", "Cancelled"] as const).map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => {
                        setStatusFilter(item);
                        setFilterOpen(false);
                        setPage(1);
                      }}
                      className="w-full px-4 py-2 text-left hover:bg-gray-100 flex gap-2 text-sm"
                    >
                      {statusFilter === item && (
                        <Check size={14} className="text-red-500" />
                      )}
                      {item}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* === TABLE === */}
      <div className="overflow-auto bg-white border border-gray-200/100 rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3" />
              <th className="px-4 py-3 text-left">Booking ID</th>
              <th className="px-4 py-3 text-left">Attendee Name</th>
              <th className="px-4 py-3 text-left">Venue Name</th>
              <th className="px-4 py-3 text-left">Date & Time</th>
              <th className="px-4 py-3 text-left">Guest</th>
              <th className="px-4 py-3 text-left">Amount</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {shown.map((b) => (
              <tr key={b.id} className="border border-gray-200/100 hover:bg-gray-50">
                <td className="px-4 py-3">
                  <input type="checkbox" />
                </td>
                <td className="px-4 py-3">{b.id}</td>
                <td className="px-4 py-3 flex gap-3 items-center">
                  <img src={b.avatar} className="w-8 h-8 rounded-full" />
                  {b.attendee}
                </td>
                <td className="px-4 py-3">{b.venue}</td>
                <td className="px-4 py-3">{b.date}</td>
                <td className="px-4 py-3">{b.guests}</td>
                <td className="px-4 py-3">{b.amount}</td>
                <td className="px-4 py-3">{b.status}</td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={(e) => handleMenuToggle(b.id, e)}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {shown.length === 0 && (
              <tr>
                <td colSpan={9} className="text-center py-6 text-gray-400">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* === FLOATING MENU === */}
      {openMenuId && dropdownPosition && (
        <div
          ref={menuRef}
          className="fixed bg-white border border-gray-200/100 rounded-lg shadow text-sm w-40 py-1 z-50"
          style={{ top: dropdownPosition.y, left: dropdownPosition.x }}
        >
          <button className="w-full px-4 py-2 text-left hover:bg-gray-100">
            View
          </button>
          <button
            onClick={() => setBookingStatusAction(openMenuId, "Complete")}
            className="w-full px-4 py-2 text-left hover:bg-gray-100"
          >
            Mark Complete
          </button>
          <button
            onClick={() => setBookingStatusAction(openMenuId, "Cancelled")}
            className="w-full px-4 py-2 text-left hover:bg-gray-100"
          >
            Cancel Booking
          </button>
        </div>
      )}

      {/* === FOOTER === */}
      <div className="flex justify-between mt-4 text-sm text-gray-500">
        <div>
          Showing {(page - 1) * perPage + 1} to{" "}
          {Math.min(page * perPage, total)} of {total}
        </div>

        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="h-8 w-8 border border-gray-200/100 rounded-full flex items-center justify-center"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="h-8 w-8 bg-gray-800 text-white rounded-full flex items-center justify-center">
            {page}
          </div>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="h-8 w-8 border border-gray-200/100 rounded-full flex items-center justify-center"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
