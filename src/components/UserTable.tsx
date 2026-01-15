import React, { useEffect, useState } from "react";
import { fetchAccounts } from "../services/accountService";

type User = {
  id: string;
  name: string;
  phone: string;
  venue?: string;
  status: "Active" | "Suspend";
  avatar?: string;
};

const UserTable: React.FC<{ limit?: number }> = ({ limit = 5 }) => {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAccounts({
      page: 1,
      limit,
    })
      .then((res) => {
        const mappedUsers = res.data.map((u: any) => ({
          id: u._id,          // ✅ important
          name: u.name,
          phone: u.phone,
          venue: u.venue,
          status: u.status,
          avatar: u.avatar,
        }));

        setData(mappedUsers);
      })
      .catch((err) => {
        console.error("Dashboard user fetch error:", err);
        setData([]);
      })
      .finally(() => setLoading(false));
  }, [limit]);

  if (loading) {
    return (
      <div className="p-6 text-center text-sm text-gray-400">
        Loading users...
      </div>
    );
  }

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
              <img
                src={u.avatar}
                className="w-8 h-8 rounded-full object-cover"
                alt={u.name}
              />
              <span className="font-medium">{u.name}</span>
            </td>

            <td className="px-4 py-3 text-gray-600">{u.phone}</td>

            <td className="px-4 py-3 text-gray-600 truncate max-w-[150px]">
              {u.venue || "-"}
            </td>

            <td className="px-4 py-3">
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  u.status === "Active"
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {u.status}
              </span>
            </td>
          </tr>
        ))}

        {data.length === 0 && (
          <tr>
            <td colSpan={4} className="py-8 text-center text-gray-400">
              No users found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default UserTable;
