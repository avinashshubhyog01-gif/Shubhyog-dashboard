import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiEdit,
  FiCalendar,
  FiUser,
  FiLock,
  FiBell,
  FiTrash2,
  FiAlertTriangle,
  FiX,
} from "react-icons/fi";

export default function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  return (
    <div className="flex-1 p-6 overflow-y-auto w-full relative">
      {/* Top header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-800">Profile</h1>

        <button
          className="flex items-center gap-2 px-6 py-2 rounded-full bg-red-500 text-white font-medium hover:bg-red-600 transition-colors shadow-md shadow-red-100"
          onClick={() => alert("Edit Profile clicked")}
        >
          <FiEdit size={18} /> Edit Profile
        </button>
      </div>

      {/* Month Filter */}
      <button className="mt-3 border border-gray-200 rounded-lg px-4 py-1 text-sm flex items-center gap-2 text-gray-600 hover:bg-gray-50 transition-colors">
        October 2025 <FiCalendar size={16} />
      </button>

      {/* Layout */}
      <div className="mt-6 flex gap-10">
        {/* Sidebar Tabs */}
        <div className="w-48 flex flex-col gap-2">
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              activeTab === "profile"
                ? "bg-red-500 text-white"
                : "hover:bg-gray-100 text-gray-700"
            }`}
          >
            <FiUser size={18} /> Profile
          </button>

          <button
            onClick={() => setActiveTab("reset")}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              activeTab === "reset"
                ? "bg-gray-200 text-gray-900"
                : "hover:bg-gray-100 text-gray-700"
            }`}
          >
            <FiLock size={18} /> Reset Password
          </button>
<button
  onClick={() => {
    setActiveTab("notification"); // Updates local state
    navigate("/notification");    // Navigates to the new route
  }}
  className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
    activeTab === "notification"
      ? "bg-gray-200 text-gray-900 font-medium"
      : "hover:bg-gray-100 text-gray-700"
  }`}
>
  <FiBell size={18} /> Notification
</button>

          <button
            onClick={() => setActiveTab("delete")}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              activeTab === "delete"
                ? "bg-red-50 text-red-600 font-semibold"
                : "text-red-500 hover:bg-red-50"
            }`}
          >
            <FiTrash2 size={18} /> Delete Account
          </button>
        </div>

        {/* Right Content Area */}
        <div className="flex-1">
          {/* Banner Section */}
          <div className="rounded-xl h-40 w-full bg-gradient-to-r from-pink-300 to-orange-300 relative shadow-sm">
            <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[-45px]">
              <img
                src="https://i.pravatar.cc/100"
                className="w-28 h-28 rounded-full border-4 border-white shadow-lg"
                alt="Profile Avatar"
              />
            </div>
          </div>

          {/* User Profile Header */}
          <div className="text-center mt-16">
            <h2 className="font-semibold text-xl text-gray-800">Anita Bajaj</h2>
            <p className="text-gray-500 text-sm">Admin</p>
          </div>

          {/* Tab Content: Profile Form */}
          {activeTab === "profile" && (
            <div className="mt-10 grid grid-cols-2 gap-6 max-w-[80%] mx-auto pb-10">
              {[
                { label: "Name", val: "Anita Bajaj" },
                { label: "Mobile Number", val: "+91 82528 01133" },
                { label: "Email Address", val: "anitabajaj321@example.com" },
                { label: "Address", val: "72 Morabadi, Ranchi, Jharkhand – 834008" },
                { label: "City", val: "Ranchi" },
                { label: "ZIP Code", val: "834008" },
              ].map((field, idx) => (
                <div key={idx}>
                  <label className="text-gray-600 text-sm font-medium">{field.label}</label>
                  <input
                    readOnly
                    className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-red-500 bg-gray-50 text-gray-700"
                    value={field.val}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Tab Content: Reset Password */}
          {activeTab === "reset" && (
            <div className="mt-10 text-center p-12 border border-dashed border-gray-200 rounded-2xl text-gray-500">
              🔐 Reset password functionality coming soon
            </div>
          )}

          {/* Tab Content: Notification */}
          {activeTab === "notification" && (
            <div className="mt-10 text-center p-12 border border-dashed border-gray-200 rounded-2xl text-gray-500">
              🔔 Notification settings coming soon
            </div>
          )}

          {/* Tab Content: Delete Account */}
          {activeTab === "delete" && (
            <div className="mt-10 text-center p-10 bg-red-50 rounded-2xl border border-red-100">
              <h3 className="text-red-800 font-semibold mb-2">Danger Zone</h3>
              <p className="text-red-600 text-sm mb-6">
                Deleting your account is permanent and cannot be undone.
              </p>
              <button
                onClick={() => setShowDeleteModal(true)}
                className="px-8 py-2.5 rounded-full border border-red-500 text-red-500 font-semibold hover:bg-red-500 hover:text-white transition-all shadow-sm"
              >
                Delete My Account
              </button>
            </div>
          )}
        </div>
      </div>

      {/* --- ATTRACTIVE DELETE POP-UP --- */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Overlay with blur */}
          <div 
            className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setShowDeleteModal(false)}
          />

          {/* Modal Box */}
          <div className="relative bg-white rounded-[2.5rem] p-8 shadow-2xl max-w-sm w-full text-center transform transition-all animate-in zoom-in duration-200">
            {/* Close Icon */}
            <button 
                onClick={() => setShowDeleteModal(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
            >
                <FiX size={20} />
            </button>

            {/* Icon Circle */}
            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-red-50 mb-6">
              <FiAlertTriangle className="h-10 w-10 text-red-500" />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-3">Are you sure?</h3>
            <p className="text-gray-500 text-sm mb-8 px-4 leading-relaxed">
              Do you really want to delete your account? This action will remove all your data and you will be logged out.
            </p>

            {/* Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                    setShowDeleteModal(false);
                    navigate("/");
                }}
                className="w-full py-3.5 bg-red-500 text-white rounded-2xl font-bold hover:bg-red-600 transition-all active:scale-95 shadow-lg shadow-red-200"
              >
                Yes, Delete My Account
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="w-full py-3.5 bg-gray-100 text-gray-700 rounded-2xl font-bold hover:bg-gray-200 transition-all"
              >
                No, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}