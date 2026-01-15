import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchBookings } from "../services/bookingService";

/* ---------------- TYPES ---------------- */
type Booking = {
  id: string;
  attendee: string;
  venue: string;
  dateTime: string;
  guests: number;
  amount: string;
  status: "Completed" | "Pending" | "Cancelled";
};

const BORDER = "border-gray-200/95";

const statusClassMap: Record<string, string> = {
  Completed: "bg-green-50 text-green-600",
  Pending: "bg-yellow-50 text-yellow-600",
  Cancelled: "bg-red-50 text-red-600",
};

const BookingTable = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  /* ---------------- FETCH LATEST BOOKINGS ---------------- */
  useEffect(() => {
    fetchBookings({
      page: 1,
      limit: 5, // 👈 ONLY LATEST 5 FOR DASHBOARD
    })
      .then((res) => {
        const mapped = res.data.map((b: any) => ({
          id: b._id,
          attendee: b.attendee ?? "—",
          venue: b.venue ?? "—",
          dateTime: b.bookingDate
            ? new Date(b.bookingDate).toLocaleString()
            : "—",
          guests: b.guests ?? 0,
          amount: `₹${(b.amount ?? 0).toLocaleString()}`,
          status: b.status,
        }));

        setBookings(mapped);
      })
      .catch((err) => {
        console.error("Dashboard booking fetch error:", err);
        setBookings([]);
      })
      .finally(() => setLoading(false));
  }, []);

  /* ---------------- RENDER ---------------- */
  return (
    <div className={`bg-white rounded-xl ${BORDER}`}>
      <div className="overflow-x-auto">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-2">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Bookings</h3>
            <p className="text-sm text-gray-500">
              Showing the most recent {bookings.length} bookings
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-sm text-gray-600">
              {bookings.length} entries
            </div>
            <button
              onClick={() => navigate("/bookings")}
              className="inline-flex items-center px-3 py-1.5 bg-red-600 text-white text-sm rounded-md hover:bg-red-700"
            >
              See all
            </button>
          </div>
        </div>

        {/* TABLE */}
        <table className="w-full text-sm border-collapse">
          <thead className="bg-gray-50">
            <tr className={`border-b ${BORDER}`}>
              <th className="p-4 text-left font-medium text-gray-600">
                Attendee Name
              </th>
              <th className="p-4 font-medium text-gray-600">
                Venue Name
              </th>
              <th className="p-4 font-medium text-gray-600">
                Date & Time
              </th>
              <th className="p-4 font-medium text-gray-600">
                Guests
              </th>
              <th className="p-4 font-medium text-gray-600">
                Amount
              </th>
              <th className="p-4 font-medium text-gray-600">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-400">
                  Loading bookings...
                </td>
              </tr>
            )}

            {!loading &&
              bookings.map((booking) => (
                <tr
                  key={booking.id}
                  className={`border-b ${BORDER} last:border-b-0 hover:bg-gray-50 transition`}
                >
                  <td className="p-4 text-gray-700">
                    {booking.attendee}
                  </td>

                  <td className="p-4 text-center text-gray-600">
                    {booking.venue}
                  </td>

                  <td className="p-4 text-center text-gray-700">
                    {booking.dateTime}
                  </td>

                  <td className="p-4 text-center text-gray-600">
                    {booking.guests}
                  </td>

                  <td className="p-4 text-center font-medium text-gray-700">
                    {booking.amount}
                  </td>

                  <td className="p-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        statusClassMap[booking.status]
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}

            {!loading && bookings.length === 0 && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-400">
                  No recent bookings found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookingTable;
