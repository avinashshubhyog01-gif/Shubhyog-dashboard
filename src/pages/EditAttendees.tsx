import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

interface Attendee {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  img?: string;
}

const seed: Attendee[] = [
  {
    id: 1,
    name: "Neha Kumari",
    phone: "+91 87950 01111",
    email: "neha.sha.mrc@gmail.com",
    address: "23 Harmu Road, Ranchi, Jharkhand – 834002",
    img: "https://i.pravatar.cc/40?img=1",
  },
];

const EditAttendee: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const attendee = seed.find((a) => a.id === Number(id));

  const [form, setForm] = useState<Attendee>({
    id: 0,
    name: "",
    phone: "",
    email: "",
    address: "",
    img: "",
  });

  const [photo, setPhoto] = useState<File | null>(null);

  useEffect(() => {
    if (attendee) setForm(attendee);
  }, [attendee]);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) setPhoto(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    // DEMO MODE: Backend API call commented out
    // In production, send attendee update to API
    alert("Attendee Updated Successfully 🎉 (Demo Mode)");
    navigate("/attendees");
  };

  return (
    <div className="px-10 py-6 overflow-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 rounded-full bg-orange-500 text-white font-medium hover:bg-orange-600"
          >
            Save Changes
          </button>
        </div>
      </div>

      <p className="text-gray-400 text-sm mt-1">
        Edit attendee details below
      </p>

      {/* Inputs */}
      <div className="mt-8 grid grid-cols-2 gap-6 max-w-[90%]">
        <div>
          <label className="text-gray-600 text-sm">Attendee Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2 outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="text-gray-600 text-sm">Mobile Number</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2 outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="text-gray-600 text-sm">Email Address</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2 outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="text-gray-600 text-sm">Address</label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2 outline-none focus:border-orange-500"
          />
        </div>
      </div>

      {/* Upload */}
      <div
        className="mt-12 border-dashed border-2 border-[#C9A3FF] rounded-lg p-12 max-w-[92%] cursor-pointer text-center"
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        {photo ? (
          <div className="text-gray-700">
            New Upload: <span className="font-medium">{photo.name}</span>
          </div>
        ) : form.img ? (
          <div className="flex flex-col items-center">
            <img src={form.img} className="w-20 h-20 rounded-full object-cover" />
            <p className="mt-2 text-gray-600">
              Drag & Drop or{" "}
              <label className="text-orange-500 cursor-pointer underline">
                choose file
                <input type="file" hidden onChange={(e) => setPhoto(e.target.files?.[0] || null)} />
              </label>
            </p>
          </div>
        ) : (
          <>
            <div className="text-orange-500 text-3xl">⬆</div>
            <p className="mt-2 text-gray-600">
              Drag & Drop or{" "}
              <label className="text-orange-500 cursor-pointer underline">
                choose file
                <input type="file" hidden onChange={(e) => setPhoto(e.target.files?.[0] || null)} />
              </label>{" "}
              to upload
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default EditAttendee;
