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

const statusClasses: Record<BookingStatus | "Default", string> = {
  Completed: "bg-green-100 text-green-600",
  Pending: "bg-yellow-100 text-yellow-600",
  Cancelled: "bg-red-100 text-red-600",
  Default: "bg-gray-100 text-gray-600",
};

/* ---------------- COMPONENT ---------------- */
const Bookings = () => {
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement | null>(null);

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<BookingFilter>("All");
  const [filterOpen, setFilterOpen] = useState(false);

  const [activeRow, setActiveRow] = useState<string | null>(null);
  const [menuPos, setMenuPos] = useState<{ x: number; y: number } | null>(null);

  const [page, setPage] = useState(1);
  const perPage = 10;

  /* ---------------- FETCH BOOKINGS ---------------- */
  useEffect(() => {
    fetchBookings({
      status: filter === "All" ? undefined : filter,
      page,
      limit: perPage,
    })
      .then((res) => {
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
          status:
            b.status === "Completed" ||
            b.status === "Pending" ||
            b.status === "Cancelled"
              ? b.status
              : "Pending",
        }));

        setBookings(mapped);
      })
      .catch(() => setBookings([]));
  }, [filter, page]);

  /* ---------------- CLOSE MENU ---------------- */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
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
      setBookings((prev) => prev.filter((b) => b.id !== id));
      setActiveRow(null);
    } catch {
      alert("Failed to delete booking");
    }
  };

  /* ---------------- RENDER ---------------- */
  return (
    <div className="w-full p-6">
      <div className="flex items-center justify-between mb-6">
        <button className="flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-lg text-sm">
          October 2025 <Calendar size={16} />
        </button>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setFilterOpen((p) => !p)}
              className="border border-gray-200 px-4 py-2 rounded-lg text-sm"
            >
              Filter
            </button>

            {filterOpen && (
              <div className="absolute bg-white border border-gray-200 shadow rounded-lg w-36 mt-2 right-0 z-20">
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
            className="bg-red-500 text-white px-5 py-2 rounded-full text-sm hover:bg-red-600 transition"
          >
            + Add New Booking
          </button>
        </div>
      </div>

      <div className="overflow-auto border border-gray-200 rounded-xl bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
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
            {bookings.map((b) => (
              <tr key={b.id} className="border-t hover:bg-gray-50 transition">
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
                    className={`px-3 py-1 text-xs rounded-full font-medium ${
                      statusClasses[b.status]
                    }`}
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

            {bookings.length === 0 && (
              <tr>
                <td colSpan={9} className="text-center py-6 text-gray-400">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {activeRow && menuPos && (
        <div
          ref={menuRef}
          className="fixed bg-white border border-gray-200 rounded-lg shadow-xl text-sm w-32 z-50"
          style={{ top: menuPos.y, left: menuPos.x }}
        >
          <button
            className="w-full text-left px-4 py-2 hover:bg-gray-50"
            onClick={() => navigate(`/bookings/edit/${activeRow}`)}
          >
            Edit
          </button>

          <button
            className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600"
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
