import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getAttendeeById,
  updateAttendee,
} from "../services/attendeeService";
import { environment } from "../environments/environment";

const EditAttendee: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [loading, setLoading] = useState(true);
  const [photo, setPhoto] = useState<File | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  /* ================= FETCH ATTENDEE ================= */

  useEffect(() => {
    if (!id) return;

    getAttendeeById(id)
      .then((data) => {
        setName(data.name || "");
        setPhone(data.phone || "");
        setEmail(data.email || "");
        setAddress(data.address || "");
        setExistingImage(data.image || null);
      })
      .catch(() => {
        alert("Failed to load attendee");
        navigate(-1);
      })
      .finally(() => setLoading(false));
  }, [id]);

  /* ================= IMAGE HANDLERS ================= */

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setPhoto(file);
      setExistingImage(null);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      setPhoto(file);
      setExistingImage(null);
    }
  };

  /* ================= UPDATE ================= */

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

      if (photo) {
        formData.append("image", photo);
      }

      await updateAttendee(id!, formData);
      navigate(-1);
    } catch (err: any) {
      alert(err.message || "Failed to update attendee");
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-gray-500">Loading attendee...</div>
    );
  }

  /* ================= RENDER ================= */

  return (
    <div className="px-10 py-6 overflow-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Attendees /
          <span className="text-gray-400 text-base ml-1">
            Edit Attendee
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
            Save
          </button>
        </div>
      </div>

      <p className="text-gray-400 text-sm mt-1">
        Update attendee information
      </p>

      {/* Form Inputs */}
      <div className="mt-8 grid grid-cols-2 gap-6 max-w-[90%]">
        <div>
          <label className="text-gray-600 text-sm">Attendee Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full border border-gray-200/100 rounded-lg px-3 py-2 outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="text-gray-600 text-sm">Mobile Number</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full border border-gray-200/100 rounded-lg px-3 py-2 outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="text-gray-600 text-sm">Email Address</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full border border-gray-200/100 rounded-lg px-3 py-2 outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="text-gray-600 text-sm">Address</label>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1 w-full border border-gray-200/100 rounded-lg px-3 py-2 outline-none focus:border-orange-500"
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
            New Image: <span className="font-medium">{photo.name}</span>
          </div>
        ) : existingImage ? (
          <div className="flex flex-col items-center gap-3">
            <img
              src={`${environment.apiUrl}${existingImage}`}
              className="w-24 h-24 rounded-full object-cover"
            />
            <p className="text-sm text-gray-600">
              Drag & drop or choose a new image to replace
            </p>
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
          </>
        )}
      </div>
    </div>
  );
};

export default EditAttendee;
