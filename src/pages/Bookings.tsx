import { useEffect, useRef, useState } from "react";
import { Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { fetchBookings, deleteBooking } from "../services/bookingService";

/* ---------------- TYPES ---------------- */
type BookingStatus = "Completed" | "Pending" | "Cancelled";
type BookingFilter = "All" | BookingStatus;

type Booking = {
  id: string;
  attendee: string;
  image: string;
  venue: string;
  date: string;
  guests: number;
  amount: string;
  status: BookingStatus;
};

/* ---------------- CONSTANTS ---------------- */
const FILTER_OPTIONS: BookingFilter[] = [
  "All",
  "Completed",
  "Pending",
  "Cancelled",
];

const statusClasses: Record<BookingStatus, string> = {
  Completed: "bg-green-100 text-green-600",
  Pending: "bg-yellow-100 text-yellow-600",
  Cancelled: "bg-red-100 text-red-600",
};

/* ---------------- COMPONENT ---------------- */
const Bookings = () => {
  const navigate = useNavigate();

  /* DATA */
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);

  /* FILTER */
  const [filter, setFilter] = useState<BookingFilter>("All");
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement | null>(null);

  /* ACTION MENU */
  const [activeRow, setActiveRow] = useState<string | null>(null);
  const [menuPos, setMenuPos] = useState<{ x: number; y: number } | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  /* PAGINATION */
  const perPage = 10;
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  /* ---------------- FETCH BOOKINGS ---------------- */
  useEffect(() => {
    let mounted = true;
    setLoading(true);

    fetchBookings({
      status: filter === "All" ? undefined : filter,
      page,
      limit: perPage,
    })
      .then((res) => {
        if (!mounted) return;

        const mapped: Booking[] = res.data.map((b: any) => ({
          id: b._id,
          attendee: b.attendee ?? "—",
          image:
            b.image ??
            "https://ui-avatars.com/api/?name=Guest&background=random",
          venue: b.venue ?? "—",
          date: b.bookingDate
            ? new Date(b.bookingDate).toLocaleString()
            : "—",
          guests: Number(b.guests) || 0,
          amount: `Rs. ${(Number(b.amount) || 0).toLocaleString()}`,
          status: b.status,
        }));

        setBookings(mapped);
        setTotalPages(res.pagination?.totalPages || 1);
      })
      .catch(() => {
        if (mounted) setBookings([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [filter, page]);

  /* ---------------- CLOSE MENUS ON OUTSIDE CLICK ---------------- */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }

      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveRow(null);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ---------------- MENU TOGGLE ---------------- */
  const toggleMenu = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();

    setMenuPos({
      x: Math.max(8, rect.right - 140),
      y: rect.bottom + window.scrollY + 6,
    });

    setActiveRow((prev) => (prev === id ? null : id));
  };

  /* ---------------- DELETE ---------------- */
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;

    try {
      await deleteBooking(id);

      // If last item on page deleted, move back a page
      if (bookings.length === 1 && page > 1) {
        setPage((p) => p - 1);
      } else {
        setBookings((prev) => prev.filter((b) => b.id !== id));
      }

      setActiveRow(null);
    } catch {
      alert("Failed to delete booking");
    }
  };

  /* ---------------- RENDER ---------------- */
  return (
    <div className="w-full p-6">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <button className="flex items-center gap-2 border border-gray-200/100 px-4 py-2 rounded-lg text-sm">
          October 2025 <Calendar size={16} />
        </button>

        <div className="flex items-center gap-3">
          {/* FILTER */}
          <div ref={filterRef} className="relative">
            <button
              onClick={() => setFilterOpen((p) => !p)}
              className="border border-gray-200/100 px-4 py-2 rounded-lg text-sm"
            >
              Filter
            </button>

            {filterOpen && (
              <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-200/100 shadow rounded-lg z-20">
                {FILTER_OPTIONS.map((x) => (
                  <button
                    key={x}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    onClick={() => {
                      setFilter(x);
                      setFilterOpen(false);
                      setPage(1);
                    }}
                  >
                    {x}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => navigate("/bookings/add")}
            className="bg-red-500 text-white px-5 py-2 rounded-full text-sm hover:bg-red-600"
          >
            + Add New Booking
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-auto border border-gray-200/100 rounded-xl bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border border-gray-200/100">
            <tr>
              <th className="px-4 py-3" />
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3 text-left">Attendee</th>
              <th className="px-4 py-3 text-left">Venue</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-center">Guests</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan={9} className="text-center py-6 text-gray-400">
                  Loading bookings...
                </td>
              </tr>
            )}

            {!loading &&
              bookings.map((b) => (
                <tr key={b.id} className="border border-gray-200/100 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <input type="checkbox" />
                  </td>
                  <td className="px-4 py-3">{b.id}</td>
                  <td className="px-4 py-3 flex items-center gap-2">
                    <img src={b.image} className="h-8 w-8 rounded-full" />
                    {b.attendee}
                  </td>
                  <td className="px-4 py-3">{b.venue}</td>
                  <td className="px-4 py-3">{b.date}</td>
                  <td className="px-4 py-3 text-center">{b.guests}</td>
                  <td className="px-4 py-3 text-right">{b.amount}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 text-xs rounded-full font-medium ${statusClasses[b.status]}`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={(e) => toggleMenu(b.id, e)}
                      className="h-8 w-8 rounded-full hover:bg-gray-200"
                    >
                      ⋮
                    </button>
                  </td>
                </tr>
              ))}

            {!loading && bookings.length === 0 && (
              <tr>
                <td colSpan={9} className="text-center py-6 text-gray-400">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center gap-2 mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-3 py-1 rounded hover:bg-gray-200 disabled:opacity-40"
        >
          ←
        </button>

        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`w-8 h-8 rounded-full ${
              page === i + 1
                ? "bg-gray-800 text-white"
                : "hover:bg-gray-200"
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-3 py-1 rounded hover:bg-gray-200 disabled:opacity-40"
        >
          →
        </button>
      </div>

      {/* ACTION MENU */}
      {activeRow && menuPos && (
        <div
          ref={menuRef}
          className="fixed bg-white border border-gray-200/100 rounded-lg shadow-xl text-sm w-32 z-50"
          style={{ top: menuPos.y, left: menuPos.x }}
        >
          <button
            className="w-full text-left px-4 py-2 hover:bg-gray-50"
            onClick={() => navigate(`/bookings/edit/${activeRow}`)}
          >
            Edit
          </button>
          <button
            className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
            onClick={() => handleDelete(activeRow)}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default Bookings;
