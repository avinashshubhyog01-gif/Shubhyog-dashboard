import React from "react";
import { MoreVertical } from "lucide-react";

// Simplified User Table for Dashboard
const UserTable: React.FC<{ limit?: number }> = ({ limit }) => {
  // Use your seed data
  const seed = [
    { id: "1", name: "Aman Sharma", phone: "77102304050", email: "AmanSh@gmail.com", venue: "Aman Banquet Hall", status: "Active", avatar: "https://i.pravatar.cc/40?img=2" },
    { id: "2", name: "Ram Kapoor", phone: "777908070605", email: "RamKp@gmail.com", venue: "Golden Leaf Banquet", status: "Active", avatar: "https://i.pravatar.cc/40?img=3" },
    // ... add more or import from a shared file
  ];

  const data = limit ? seed.slice(0, limit) : seed;

  return (
    <table className="w-full text-sm">
      <thead className="bg-gray-50 text-gray-600">
        <tr>
          <th className="px-4 py-3 text-left">User Name</th>
          <th className="px-4 py-3 text-left">Contact</th>
          <th className="px-4 py-3 text-left">Venue</th>
          <th className="px-4 py-3 text-left">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {data.map((u) => (
          <tr key={u.id} className="hover:bg-gray-50">
            <td className="px-4 py-3 flex items-center gap-3">
              <img src={u.avatar} className="w-8 h-8 rounded-full object-cover" alt="" />
              <span className="font-medium">{u.name}</span>
            </td>
            <td className="px-4 py-3 text-gray-600">{u.phone}</td>
            <td className="px-4 py-3 text-gray-600">{u.venue}</td>
            <td className="px-4 py-3">
              <span className={`px-2 py-0.5 rounded-full text-xs ${u.status === "Active" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>
                {u.status}
              </span>
            </td>
        
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;