import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createAttendee } from "../services/attendeeService";

const AddNewAttendee: React.FC = () => {
  const navigate = useNavigate();

  const [photo, setPhoto] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) setPhoto(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) setPhoto(file);
  };

  const handleSubmit = async () => {
    if (!name || !phone) {
      alert("Name and phone are required");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("phone", phone);
      formData.append("email", email);
      formData.append("address", address);
      if (photo) formData.append("image", photo);

      await createAttendee(formData);
      navigate(-1);
    } catch (err: any) {
      alert(err.message || "Failed to add attendee");
    }
  };

  return (
    <div className="px-10 py-6 overflow-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Attendees /
          <span className="text-gray-400 text-base ml-1">
            Add New Attendee
          </span>
        </h2>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 rounded-full border border-gray-200/100 text-gray-600 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 rounded-full bg-orange-500 text-white font-medium hover:bg-orange-600"
          >
            Add
          </button>
        </div>
      </div>

      <p className="text-gray-400 text-sm mt-1">
        Please fill the required information
      </p>

      {/* Form Inputs */}
      <div className="mt-8 grid grid-cols-2 gap-6 max-w-[90%]">
        <div>
          <label className="text-gray-600 text-sm">Attendee Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full border border-gray-200/100 rounded-lg px-3 py-2 outline-none focus:border-orange-500"
            placeholder="Rohit Mehta"
          />
        </div>

        <div>
          <label className="text-gray-600 text-sm">Mobile Number</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full border border-gray-200/100 rounded-lg px-3 py-2 outline-none focus:border-orange-500"
            placeholder="+91 79923 01233"
          />
        </div>

        <div>
          <label className="text-gray-600 text-sm">Email Address</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full border border-gray-200/100 rounded-lg px-3 py-2 outline-none focus:border-orange-500"
            placeholder="rohit.mehta@gmail.com"
          />
        </div>

        <div>
          <label className="text-gray-600 text-sm">Address</label>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1 w-full border border-gray-200/100 rounded-lg px-3 py-2 outline-none focus:border-orange-500"
            placeholder="15 Circular Road, Ranchi, Jharkhand - 834001"
          />
        </div>
      </div>

      {/* Upload Photo Box */}
      <div
        className="mt-12 border-dashed border-2 border-[#C9A3FF] rounded-lg p-12 max-w-[92%] cursor-pointer text-center"
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        {photo ? (
          <div className="text-gray-700">
            Uploaded: <span className="font-medium">{photo.name}</span>
          </div>
        ) : (
          <>
            <div className="text-orange-500 text-3xl">⬆</div>
            <p className="mt-2 text-gray-600">
              Drag & Drop or{" "}
              <label className="text-orange-500 cursor-pointer underline">
                choose file
                <input type="file" hidden onChange={handleFileSelect} />
              </label>{" "}
              to upload
            </p>
            <p className="text-xs text-gray-400">
              Supported formats: Jpeg, png
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default AddNewAttendee;
