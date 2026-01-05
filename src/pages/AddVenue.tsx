import { useState, useEffect } from "react";
import { Upload, MapPin, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const categories = ["Wedding", "Birthday", "Corporate", "Party"];
const amenities = ["Catering", "Decoration", "Music", "Parking"];

export default function AddVenue() {
  const navigate = useNavigate();
  const { id } = useParams(); // Capture ID from URL for editing
  const isEditMode = Boolean(id);
  
  const [file, setFile] = useState<File | null>(null);

  // In a real app, you would fetch venue data here using the 'id'
  // and set it to state. For now, we'll use your default values.

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) setFile(selected);
  };

  const handleSubmit = () => {
    // DEMO MODE: Backend API call commented out
    // In production, send venue data to API
    alert(isEditMode ? "Venue Updated Successfully! (Demo Mode)" : "Venue Added Successfully! (Demo Mode)");
    navigate("/venues");
  };

  return (
    <div className="flex flex-col p-8">
      {/* Dynamic Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-700">
          <span className="text-gray-500">Venus /</span>{" "}
          {isEditMode ? "Update Venu" : "Add New Venu"}
        </h2>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/venues")}
            className="px-5 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition shadow-sm"
          >
            {isEditMode ? "Update" : "Add"}
          </button>
        </div>
      </div>

      {/* Form Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6 shadow-sm">
        
        {/* Name + Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-500 mb-1 block">Venu Name</label>
            <input
              placeholder="Enter venue name"
              defaultValue={isEditMode ? "NJJ Marriage Garden" : ""}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500 mb-1 block">Category</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none">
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
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none">
              {amenities.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-500 mb-1 block">Location</label>
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <input
                placeholder="Enter location"
                defaultValue={isEditMode ? "Someshwari Nagar, Bajra" : ""}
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
              placeholder="Rs."
              defaultValue={isEditMode ? "Rs. 100,000" : ""}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500 mb-1 block">Organiser Name</label>
            <input
              placeholder="Enter organiser name"
              defaultValue={isEditMode ? "NJJ Management" : ""}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="text-sm text-gray-500 mb-1 block">Description</label>
          <textarea
            rows={4}
            placeholder="Write about the venue..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-red-500"
          ></textarea>
        </div>

        {/* Image Upload */}
        <div>
          <label className="text-sm text-gray-500 mb-1 block">Upload Cover Photo</label>
          <div className="mt-2 h-48 border-2 border-gray-200 border-dashed rounded-xl flex items-center justify-center relative bg-gray-50 hover:bg-gray-100 transition duration-200">
            {!file ? (
              <label className="flex flex-col items-center gap-2 text-gray-600 cursor-pointer">
                <Upload size={26} className="text-red-500" />
                <p className="text-sm font-medium">
                  Drag & Drop or <span className="text-red-500 underline">choose file</span>
                </p>
                <p className="text-xs text-gray-400">Supported: Video, Jpeg, Png</p>
                <input type="file" className="hidden" onChange={handleFileChange} />
              </label>
            ) : (
              <div className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm">
                <p className="text-sm font-medium text-gray-700 max-w-[200px] truncate">{file.name}</p>
                <button onClick={() => setFile(null)} className="p-1 hover:bg-red-50 rounded-full transition">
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