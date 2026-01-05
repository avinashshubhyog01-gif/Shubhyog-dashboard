import { useState } from "react";
import { Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

const defaultBookings = [
  {
    id: "890019",
    attendee: "Rajesh Kumar",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    venue: "NJJ Marriage Garden",
    date: "Oct 10 · 08:10 PM",
    guests: 2500,
    amount: "Rs. 100,000",
    type: "Credit Card",
    status: "Completed",
  },
  {
    id: "800192",
    attendee: "Neha Kumari",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
    venue: "Ravi Banquet Hall",
    date: "Oct 15 · 07:00 PM",
    guests: 2000,
    amount: "Rs. 110,000",
    type: "Credit Card",
    status: "Cancelled",
  },
  {
    id: "861726",
    attendee: "Amit Ranjan",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    venue: "Ranchi Haveli Banquet",
    date: "Oct 07 · 08:10 PM",
    guests: 2000,
    amount: "Rs. 130,000",
    type: "Credit Card",
    status: "Pending",
  },
];

const statusClasses: Record<string, string> = {
  Completed: "bg-green-100 text-green-600",
  Cancelled: "bg-red-100 text-red-600",
  Pending: "bg-yellow-100 text-yellow-600",
};

const Bookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState(defaultBookings);
  const [filter, setFilter] = useState<string>("All");
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeRow, setActiveRow] = useState<string | null>(null);

  const filtered = bookings.filter((b) =>
    filter === "All" ? true : b.status === filter
  );

  const handleDelete = (id: string) => {
    // DEMO MODE: Backend API call commented out
    // In production, send delete request to API
    setBookings(bookings.filter((x) => x.id !== id));
  };

  return (
    <div className="w-full p-6">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium">
            October 2025
            <Calendar size={16} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          {/* FILTER */}
          <div className="relative">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center gap-2 border border-gray-200/100 px-4 py-2 rounded-lg text-sm font-medium"
            >
              Filter
            </button>

            {filterOpen && (
              <div className="absolute bg-white border border-gray-200/100 shadow-lg rounded-lg w-36 mt-2 right-0 z-10">
                {["All", "Completed", "Pending", "Cancelled"].map((x) => (
                  <button
                    key={x}
                    className="w-full  text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    onClick={() => {
                      setFilter(x);
                      setFilterOpen(false);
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
            className="flex items-center gap-2 bg-red-500 text-white px-5 py-2 rounded-full text-sm font-medium"
          >
            + Add New Booking
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-auto border border-gray-200/100 rounded-xl bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 border border-gray-200/100">
            <tr>
              <th className="px-4 py-3"></th>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3 text-left">Attendee</th>
              <th className="px-4 py-3 text-left">Venue</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-center">Guests</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-center">Menu</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((b) => (
              <tr
                key={b.id}
                className="border border-gray-200/100 hover:bg-gray-50 relative"
              >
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

                {/* 3 DOT MENU */}
                <td className="px-4 py-3 text-center relative">
                  <button
                    onClick={() =>
                      setActiveRow(activeRow === b.id ? null : b.id)
                    }
                    className="p-2 rounded hover:bg-gray-100"
                  >
                    ⋮
                  </button>

                  {activeRow === b.id && (
                    <div className="absolute right-4 bg-white border border-gray-200/100 rounded-lg shadow-md text-sm w-28 py-1 z-20">
                    <button
  className="w-full text-left px-4 py-2 hover:bg-gray-100"
onClick={() => navigate(`/bookings/edit/${b.id}`)}
>
  Edit
</button>

                      <button
                        onClick={() => handleDelete(b.id)}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={10}
                  className="text-center py-6 text-gray-400"
                >
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Bookings;
