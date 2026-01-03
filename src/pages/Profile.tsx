import { useState } from "react";

import {
  FiEdit,
  FiCalendar,
  FiUser,
  FiLock,
  FiBell,
  FiTrash2,
} from "react-icons/fi";

export default function Profile() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="flex-1 p-6 overflow-y-auto w-full">
      {/* Top header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Profile</h1>

        <button
          className="flex items-center gap-2 px-6 py-2 rounded-full bg-red-500 text-white font-medium hover:bg-red-600"
          onClick={() => alert("Edit Profile clicked")}
        >
          <FiEdit size={18} /> Edit Profile
        </button>
      </div>

      {/* Month Filter */}
      <button className="mt-3 border border-gray-200 rounded-lg px-4 py-1 text-sm flex items-center gap-2">
        October 2025 <FiCalendar size={16} />
      </button>

      {/* Layout */}
      <div className="mt-6 flex gap-10">
        {/* Tabs left */}
        <div className="w-48 flex flex-col gap-2">
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeTab === "profile"
                ? "bg-red-500 text-white"
                : "hover:bg-gray-100 text-gray-700"
            }`}
          >
            <FiUser size={18} /> Profile
          </button>

          <button
            onClick={() => setActiveTab("reset")}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeTab === "reset"
                ? "bg-gray-200"
                : "hover:bg-gray-100 text-gray-700"
            }`}
          >
            <FiLock size={18} /> Reset Password
          </button>

          <button
            onClick={() => setActiveTab("notification")}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeTab === "notification"
                ? "bg-gray-200"
                : "hover:bg-gray-100 text-gray-700"
            }`}
          >
            <FiBell size={18} /> Notification
          </button>

          <button
            onClick={() => setActiveTab("delete")}
            className="px-4 py-2 rounded-lg flex items-center gap-2 text-red-500 hover:bg-red-50"
          >
            <FiTrash2 size={18} /> Delete Account
          </button>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex-1">
          {/* Banner */}
          <div className="rounded-xl h-40 w-full bg-gradient-to-r from-pink-300 to-orange-300 relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[-45px]">
              <img
                src="https://i.pravatar.cc/100"
                className="w-28 h-28 rounded-full border-4 border-white"
              />
            </div>
          </div>

          {/* User Name */}
          <div className="text-center mt-16">
            <h2 className="font-semibold text-xl">Anita Bajaj</h2>
            <p className="text-gray-500 text-sm">Admin</p>
          </div>

          {/* FORM */}
          {activeTab === "profile" && (
            <div className="mt-10 grid grid-cols-2 gap-6 max-w-[80%] mx-auto">
              <div>
                <label className="text-gray-600 text-sm">Name</label>
                <input
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-red-500"
                  value="Anita Bajaj"
                />
              </div>

              <div>
                <label className="text-gray-600 text-sm">Mobile Number</label>
                <input
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-red-500"
                  value="+91 82528 01133"
                />
              </div>

              <div>
                <label className="text-gray-600 text-sm">Email Address</label>
                <input
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-red-500"
                  value="anitabajaj321@example.com"
                />
              </div>

              <div>
                <label className="text-gray-600 text-sm">Address</label>
                <input
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-red-500"
                  value="72 Morabadi, Ranchi, Jharkhand – 834008"
                />
              </div>

              <div>
                <label className="text-gray-600 text-sm">City</label>
                <input
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-red-500"
                  value="Ranchi"
                />
              </div>

              <div>
                <label className="text-gray-600 text-sm">ZIP Code</label>
                <input
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-red-500"
                  value="834008"
                />
              </div>
            </div>
          )}

          {/* OTHER TABS */}
          {activeTab === "reset" && (
            <div className="mt-10 text-center text-gray-600">
              🔐 Reset password functionality coming soon
            </div>
          )}
          {activeTab === "notification" && (
            <div className="mt-10 text-center text-gray-600">
              🔔 Notification settings coming soon
            </div>
          )}
          {activeTab === "delete" && (
            <div className="mt-10 text-center">
              <button className="px-6 py-2 rounded-full border border-red-500 text-red-500 hover:bg-red-50">
                Delete My Account
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
