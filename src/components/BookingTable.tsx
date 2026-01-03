import { useNavigate } from "react-router-dom";

const bookings = [
  {
    id: 1,
    attendee: "Rahul Sharma",
    venue: "Grand Palace",
    dateTime: "12 Oct 2025, 6:30 PM",
    guests: 120,
    amount: "₹45,000",
    status: "Confirmed",
  },
  {
    id: 2,
    attendee: "Anita Verma",
    venue: "Royal Orchid",
    dateTime: "15 Oct 2025, 4:00 PM",
    guests: 80,
    amount: "₹32,000",
    status: "Pending",
  },
  {
    id: 3,
    attendee: "Karan Mehta",
    venue: "Sunset Lawns",
    dateTime: "18 Oct 2025, 7:00 PM",
    guests: 150,
    amount: "₹58,000",
    status: "Cancelled",
  },
  {
    id: 4,
    attendee: "Pooja Singh",
    venue: "City Convention Hall",
    dateTime: "22 Oct 2025, 5:30 PM",
    guests: 200,
    amount: "₹75,000",
    status: "Confirmed",
  },
];

const BORDER = "border-gray-200/95";

const BookingTable = () => {
  const navigate = useNavigate();

  return (
    <div className={`bg-white rounded-xl  ${BORDER}`}>
      <div className="overflow-x-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-2">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Bookings</h3>
            <p className="text-sm text-gray-500">Showing the most recent {bookings.length} bookings</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-sm text-gray-600">{bookings.length} entries</div>
            <button
              onClick={() => navigate("/bookings")}
              className="inline-flex items-center px-3 py-1.5 bg-red-600 text-white text-sm rounded-md hover:bg-indigo-700"
            >
              See all
            </button>
          </div>
        </div>
        <table className="w-full text-sm border-collapse">
          
          {/* HEADER */}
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
                Total Guests
              </th>
              <th className="p-4 font-medium text-gray-600">
                Amount
              </th>
              <th className="p-4 font-medium text-gray-600">
                Status
              </th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className={`border-b ${BORDER} last:border-b-0 hover:bg-gray-50 transition`}
              >
                <td className="p-4 text-left text-gray-700">
                  {booking.attendee}
                </td>

                <td className="p-4 text-center text-gray-600">
                  {booking.venue}
                </td>

                <td className="p-4 text-center">
                  <div className="text-gray-700">
                    {booking.dateTime}
                  </div>
                </td>

                <td className="p-4 text-center text-gray-600">
                  {booking.guests}
                </td>

                <td className="p-4 text-center font-medium text-gray-700">
                  {booking.amount}
                </td>

                <td className="p-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium
                      ${
                        booking.status === "Confirmed"
                          ? "bg-green-50 text-green-600"
                          : booking.status === "Pending"
                          ? "bg-yellow-50 text-yellow-600"
                          : "bg-red-50 text-red-600"
                      }`}
                  >
                    {booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default BookingTable;
