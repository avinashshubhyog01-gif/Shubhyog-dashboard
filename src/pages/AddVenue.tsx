import { useEffect, useState } from "react";
import { Upload, MapPin, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createVenue,
  getVenueById,
  updateVenue,
} from "../services/venueService";
import { uploadImage } from "../services/uploadService";

const categories = ["Wedding", "Birthday", "Corporate", "Party"];
const amenities = ["Catering", "Decoration", "Music", "Parking"];

export default function AddVenue() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  /* ---------------- STATE ---------------- */
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    category: categories[0],
    address: "",
    price: "",
    organiser: "",
    description: "",
    amenities: "",
    image: "", // stored filename from DB
  });

  /* ---------------- LOAD VENUE (EDIT MODE) ---------------- */
  useEffect(() => {
    if (!isEditMode || !id) return;

    const loadVenue = async () => {
      try {
        const res = await getVenueById(id);
        const venue = res.data;

        setForm({
          name: venue.name || "",
          category: venue.category || categories[0],
          address: venue.address || "",
          price: venue.price?.toString() || "",
          organiser: venue.organiser || "",
          description: venue.description || "",
          amenities: venue.amenities || "",
          image: venue.image || "",
        });
      } catch (error: any) {
        alert(error.message || "Failed to load venue");
        navigate("/venues");
      }
    };

    loadVenue();
  }, [id, isEditMode, navigate]);

  /* ---------------- HANDLERS ---------------- */
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) setFile(selected);
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async () => {
    try {
      setLoading(true);

      let imageName = form.image;

      // ✅ Upload image ONLY if user selected a new file
      if (file) {
        imageName = await uploadImage(file);
      }

      if (!imageName) {
        alert("Please upload a cover image");
        return;
      }

      const payload = {
        name: form.name,
        category: form.category,
        address: form.address,
        price: Number(form.price),
        image: imageName, // ✅ filename stored in DB
      };

      if (isEditMode && id) {
        await updateVenue(id, payload);
        alert("Venue updated successfully");
      } else {
        await createVenue(payload);
        alert("Venue added successfully");
      }

      navigate("/venues");
    } catch (error: any) {
      alert(error.message || "Failed to save venue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col p-8">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-700">
          <span className="text-gray-500">Venues /</span>{" "}
          {isEditMode ? "Update Venue" : "Add New Venue"}
        </h2>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/venues")}
            className="px-5 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            disabled={loading}
            onClick={handleSubmit}
            className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition shadow-sm disabled:opacity-60"
          >
            {loading ? "Saving..." : isEditMode ? "Update" : "Add"}
          </button>
        </div>
      </div>

      {/* FORM */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6 shadow-sm">
        {/* Name + Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-500 mb-1 block">Venue Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter venue name"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500 mb-1 block">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none"
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Amenities + Location */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-500 mb-1 block">Amenities</label>
            <select
              name="amenities"
              value={form.amenities}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none"
            >
              {amenities.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-500 mb-1 block">Location</label>
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Enter location"
                className="flex-1 px-3 py-2 outline-none"
              />
              <MapPin size={18} className="mx-3 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Amount + Organiser */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-500 mb-1 block">Amount</label>
            <input
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Rs."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500 mb-1 block">
              Organiser Name
            </label>
            <input
              name="organiser"
              value={form.organiser}
              onChange={handleChange}
              placeholder="Enter organiser name"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="text-sm text-gray-500 mb-1 block">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            placeholder="Write about the venue..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-red-500"
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="text-sm text-gray-500 mb-1 block">
            Upload Cover Photo
          </label>
          <div className="mt-2 h-48 border-2 border-gray-200 border-dashed rounded-xl flex items-center justify-center bg-gray-50">
            {!file ? (
              <label className="flex flex-col items-center gap-2 text-gray-600 cursor-pointer">
                <Upload size={26} className="text-red-500" />
                <p className="text-sm font-medium">
                  Drag & Drop or{" "}
                  <span className="text-red-500 underline">choose file</span>
                </p>
                <input type="file" className="hidden" onChange={handleFileChange} />
              </label>
            ) : (
              <div className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm">
                <p className="text-sm font-medium truncate max-w-[200px]">
                  {file.name}
                </p>
                <button onClick={() => setFile(null)}>
                  <X size={18} className="text-red-500" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
