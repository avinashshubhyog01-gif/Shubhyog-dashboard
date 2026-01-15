import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CalendarDays, MapPin } from "lucide-react";
import {
  createBooking,
  updateBooking,
  getBookingById,
} from "../services/bookingService";

const AddNewBooking: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);

  /* ---------------- STATE ---------------- */
  const [venue, setVenue] = useState("");
  const [category, setCategory] = useState("Wedding");
  const [bookingDate, setBookingDate] = useState("");
  const [location, setLocation] = useState("");
  const [amenities, setAmenities] = useState("Catering");
  const [paymentType, setPaymentType] = useState("Credit Card");
  const [amount, setAmount] = useState("");
  const [attendee, setAttendee] = useState("");
  const [status, setStatus] = useState<"Completed" | "Cancelled">("Completed");
  const [loading, setLoading] = useState(false);

  /* ---------------- LOAD DATA (EDIT) ---------------- */
  useEffect(() => {
    if (!isEdit || !id) return;

    getBookingById(id)
      .then((res) => {
        const b = res.data ?? res;

        setVenue(b.venue ?? "");
        setCategory(b.category ?? "Wedding");
        setBookingDate(b.bookingDate?.slice(0, 16) ?? "");
        setLocation(b.location ?? ""); // ✅ FIX
        setAmenities(b.amenities ?? "Catering");
        setPaymentType(b.paymentType ?? "Credit Card");
        setAmount(String(b.amount ?? ""));
        setAttendee(b.attendee ?? "");
        setStatus(b.status ?? "Completed");
      })
      .catch(() => {
        alert("Booking not found");
        navigate("/bookings");
      });
  }, [id, isEdit, navigate]);

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      venue,
      category,
      bookingDate: new Date(bookingDate).toISOString(),
      location,            // ✅ REQUIRED
      amenities,           // ✅ REQUIRED
      attendee,
      guests: 0,
      amount: Number(amount),
      paymentType,
      status,
    };

    try {
      setLoading(true);

      if (isEdit && id) {
        await updateBooking(id, payload);
        alert("Booking updated successfully");
      } else {
        await createBooking(payload);
        alert("Booking added successfully");
      }

      navigate("/bookings");
    } catch (err: any) {
      alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="w-full p-8">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Bookings / {isEdit ? "Edit Booking" : "Add New Booking"}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Please fill the required information
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/bookings")}
            className="px-6 py-2 border border-gray-200 rounded-full"
          >
            Cancel
          </button>

          <button
            type="submit"
            form="bookingForm"
            disabled={loading}
            className="px-6 py-2 bg-red-500 text-white rounded-full"
          >
            {loading ? (isEdit ? "Updating..." : "Adding...") : isEdit ? "Update" : "Add"}
          </button>
        </div>
      </div>

      {/* FORM */}
      <form
        id="bookingForm"
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl"
      >
        {/* Venue */}
        <div>
          <label className="text-sm text-gray-600">Venue Name</label>
          <input
            className="border p-3 rounded-lg w-full mt-1"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="text-sm text-gray-600">Category</label>
          <select
            className="border p-3 rounded-lg w-full mt-1"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Wedding</option>
            <option>Birthday</option>
            <option>Corporate Event</option>
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="text-sm text-gray-600">Date & Time</label>
          <div className="relative mt-1">
            <input
              type="datetime-local"
              className="border p-3 rounded-lg w-full"
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              required
            />
            <CalendarDays className="absolute right-3 top-3 text-gray-400" />
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="text-sm text-gray-600">Location</label>
          <div className="relative mt-1">
            <input
              className="border p-3 rounded-lg w-full"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Kanke Road, Ranchi, India"
            />
            <MapPin className="absolute right-3 top-3 text-gray-400" />
          </div>
        </div>

        {/* Amenities */}
        <div>
          <label className="text-sm text-gray-600">Amenities</label>
          <select
            className="border p-3 rounded-lg w-full mt-1"
            value={amenities}
            onChange={(e) => setAmenities(e.target.value)}
          >
            <option>Catering</option>
            <option>Decoration</option>
            <option>Lighting & Sound</option>
          </select>
        </div>

        {/* Payment */}
        <div>
          <label className="text-sm text-gray-600">Payment Type</label>
          <select
            className="border p-3 rounded-lg w-full mt-1"
            value={paymentType}
            onChange={(e) => setPaymentType(e.target.value)}
          >
            <option>Credit Card</option>
            <option>Cash</option>
            <option>UPI</option>
            <option>Net Banking</option>
          </select>
        </div>

        {/* Amount */}
        <div>
          <label className="text-sm text-gray-600">Amount</label>
          <input
            className="border p-3 rounded-lg w-full mt-1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        {/* Attendee */}
        <div>
          <label className="text-sm text-gray-600">Attendee Name</label>
          <input
            className="border p-3 rounded-lg w-full mt-1"
            value={attendee}
            onChange={(e) => setAttendee(e.target.value)}
            required
          />
        </div>

        {/* Status */}
        <div className="col-span-2 flex gap-8 mt-2">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={status === "Completed"}
              onChange={() => setStatus("Completed")}
            />
            Completed
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={status === "Cancelled"}
              onChange={() => setStatus("Cancelled")}
            />
            Cancelled
          </label>
        </div>
      </form>
    </div>
  );
};

export default AddNewBooking;
