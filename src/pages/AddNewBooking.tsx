import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, MapPin, HelpCircle } from "lucide-react";

const AddNewBooking: React.FC = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState("Completed");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // DEMO MODE: Backend API call commented out
    // In production, send booking data to API
    alert("Booking Added Successfully! (Demo Mode)");
    navigate("/bookings");
  };

  return (
    <div className="w-full p-8">
      {/* TOP */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-800">
          Bookings / <span className="font-medium text-gray-600">Add New Booking</span>
        </h2>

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
            Add
          </button>
        </div>
      </div>

      {/* FORM */}
      <form
        id="bookingForm"
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl"
      >
        {/* Venue Name */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Venue Name</label>
          <input
            type="text"
            placeholder="Crystal Palace Banquet"
            className="border border-gray-200/100 rounded-lg p-3 outline-gray-300"
          />
        </div>

        {/* Category */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Category</label>
          <select className="border border-gray-200/100  rounded-lg p-3 text-gray-700">
            <option>Wedding</option>
            <option>Birthday</option>
            <option>Corporate Event</option>
          </select>
        </div>

        {/* Date */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Date & Time</label>
          <div className="relative">
            <input
              type="datetime-local"
              className="border border-gray-200/100  rounded-lg p-3 w-full pr-10"
            />
            <CalendarDays
              size={18}
              className="absolute top-3 right-3 text-gray-400"
            />
          </div>
        </div>

        {/* Location */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Location</label>
          <div className="relative">
            <input
              type="text"
              placeholder="Kanke Road, Ranchi, India"
              className="border border-gray-200/100  rounded-lg p-3 w-full pr-10"
            />
            <MapPin size={18} className="absolute top-3 right-3 text-gray-400" />
          </div>
        </div>

        {/* Amenities */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Amenities</label>
          <select className="border border-gray-200/100  rounded-lg p-3 text-gray-700">
            <option>Catering</option>
            <option>Decoration</option>
            <option>Lighting & Sound</option>
          </select>
        </div>

        {/* Type */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Type</label>
          <select className="border border-gray-200/100  rounded-lg p-3 text-gray-700">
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
              placeholder="Rs. 170,000"
              className="border border-gray-200/100  rounded-lg p-3 w-full pr-10"
            />
            <HelpCircle size={18} className="absolute top-3 right-3 text-gray-400" />
          </div>
        </div>

        {/* Attendee Name */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">Attendee Name</label>
          <input
            type="text"
            placeholder="Rajesh Kumar"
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

export default AddNewBooking;
