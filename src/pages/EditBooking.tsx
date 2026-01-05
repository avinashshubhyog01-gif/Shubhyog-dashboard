import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CalendarDays, MapPin, HelpCircle } from "lucide-react";

const bookings = [
  {
    id: "890019",
    attendee: "Rajesh Kumar",
    venue: "NJJ Marriage Garden",
    date: "2025-10-10T20:10",
    location: "Kanke Road, Ranchi, India",
    guests: 2500,
    amount: "Rs. 100,000",
    amenities: "Catering",
    type: "Credit Card",
    status: "Completed",
  },
  {
    id: "800192",
    attendee: "Neha Kumari",
    venue: "Ravi Banquet Hall",
    date: "2025-10-15T19:00",
    location: "Bariatu, Ranchi",
    guests: 2000,
    amount: "Rs. 110,000",
    amenities: "Decoration",
    type: "Credit Card",
    status: "Cancelled",
  },
];

const EditBooking: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return (
      <div className="p-6 text-center text-red-600">
        ⚠️ Booking not found — invalid URL or missing ID!
      </div>
    );
  }

  const [status, setStatus] = useState(booking.status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // DEMO MODE: Backend API call commented out
    // In production, send booking update to API
    alert("Booking Updated Successfully! (Demo Mode)");
    navigate("/bookings");
  };

  return (
    <div className="w-full p-8">
      {/* TOP */}
      <div className="flex items-center justify-between mb-6">

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/bookings")}
            className="px-6 py-2 border border-gray-200/100 rounded-full hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            form="bookingForm"
            className="px-6 py-2 bg-red-500 text-white rounded-full hover:bg-red-600"
          >
            Update
          </button>
        </div>
      </div>

      {/* FORM */}
      <form
        id="bookingForm"
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl"
      >
        {/* ID (read only) */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Booking ID</label>
          <input
            type="text"
            className="border border-gray-200/100 rounded-lg p-3 bg-gray-100"
            value={booking.id}
            disabled
          />
        </div>

        {/* Venue Name */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Venue Name</label>
          <input
            type="text"
            defaultValue={booking.venue}
            className="border border-gray-200/100 rounded-lg p-3 outline-gray-300"
          />
        </div>

        {/* Date */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Date & Time</label>
          <div className="relative">
            <input
              type="datetime-local"
              defaultValue={booking.date}
              className="border border-gray-200/100 rounded-lg p-3 w-full pr-10"
            />
            <CalendarDays size={18} className="absolute top-3 right-3 text-gray-400" />
          </div>
        </div>

        {/* Location */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Location</label>
          <div className="relative">
            <input
              type="text"
              defaultValue={booking.location}
              className="border border-gray-200/100 rounded-lg p-3 w-full pr-10"
            />
            <MapPin size={18} className="absolute top-3 right-3 text-gray-400" />
          </div>
        </div>

        {/* Amenities */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Amenities</label>
          <select
            defaultValue={booking.amenities}
            className="border border-gray-200/100 rounded-lg p-3 text-gray-700"
          >
            <option>Catering</option>
            <option>Decoration</option>
            <option>Lighting & Sound</option>
          </select>
        </div>

        {/* Type */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Type</label>
          <select
            defaultValue={booking.type}
            className="border border-gray-200/100 rounded-lg p-3 text-gray-700"
          >
            <option>Credit Card</option>
            <option>Paypal</option>
            <option>Cash</option>
          </select>
        </div>

        {/* Amount */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Amount</label>
          <div className="relative">
            <input
              type="text"
              defaultValue={booking.amount}
              className="border border-gray-200/100 rounded-lg p-3 w-full pr-10"
            />
            <HelpCircle size={18} className="absolute top-3 right-3 text-gray-400" />
          </div>
        </div>

        {/* Attendee Name */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Attendee Name</label>
          <input
            type="text"
            defaultValue={booking.attendee}
            className="border border-gray-200 rounded-lg p-3"
          />
        </div>

        {/* Status */}
        <div className="col-span-2">
          <label className="text-sm text-gray-600 block mb-3">Status</label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="status"
                checked={status === "Completed"}
                onChange={() => setStatus("Completed")}
              />
              Completed
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="status"
                checked={status === "Cancelled"}
                onChange={() => setStatus("Cancelled")}
              />
              Cancelled
            </label>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditBooking;
