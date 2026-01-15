import React, { useEffect, useRef, useState } from "react";
import {
  MoreVertical,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  fetchAccounts,
  updateAccountStatus,
} from "../services/accountService";

type User = {
  id: string;
  name: string;
  phone: string;
  email: string;
  venue?: string;
  status: "Active" | "Suspend";
  avatar?: string;
};

export default function UserManagement() {
  const navigate = useNavigate();

  /* ---------------- STATE ---------------- */
  const [data, setData] = useState<User[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);

  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"All" | "Customer" | "Vendor">("All");
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Active" | "Suspend"
  >("All");

  const [page, setPage] = useState(1);
  const perPage = 10;
  const totalPages = Math.max(1, Math.ceil(totalRecords / perPage));

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [dropdownPosition, setDropdownPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  /* ---------------- FETCH USERS (BACKEND) ---------------- */
  useEffect(() => {
fetchAccounts({
  role: tab === "All" ? undefined : tab.toLowerCase(),
  status: statusFilter === "All" ? undefined : statusFilter,
  search: query || undefined,
  page,
  limit: perPage,
})
    .then((res) => {
      // 🔥 THIS MAPPING IS THE FIX
      const mappedUsers = res.data.map((u: any) => ({
        id: u._id,            // ✅ VERY IMPORTANT
        name: u.name,
        phone: u.phone,
        email: u.email,
        venue: u.venue,
        status: u.status,
        avatar: u.avatar,
      }));

      setData(mappedUsers);
      setTotalRecords(res.pagination.total);
    })
    .catch((err) => {
      console.error("User fetch error:", err);
      setData([]);
      setTotalRecords(0);
    });
}, [tab, statusFilter, query, page]);


  /* ---------------- CLOSE MENU ON OUTSIDE CLICK ---------------- */
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ---------------- STATUS UPDATE ---------------- */
  const setStatus = async (id: string, status: User["status"]) => {
    try {
      await updateAccountStatus(id, status);
      setData((prev) =>
        prev.map((u) => (u.id === id ? { ...u, status } : u))
      );
    } catch (err) {
      console.error("Status update failed:", err);
    } finally {
      setOpenMenuId(null);
    }
  };

  /* ---------------- MENU POSITION ---------------- */
  const handleMenuToggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const menuWidth = 160;

    let x = rect.right - menuWidth;
    if (x < 8) x = rect.left;
    if (x + menuWidth > window.innerWidth)
      x = Math.max(8, window.innerWidth - menuWidth - 8);

    const y = rect.bottom + window.scrollY + 6;
    setDropdownPosition({ x, y });
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  /* ---------------- RENDER ---------------- */
  return (
    <div className="p-6 w-full overflow-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-800">
          User Management / {tab}
        </h2>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 border border-gray-200/100 rounded-lg px-3 py-1 bg-white">
            <Search size={16} className="text-gray-500" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search"
              className="outline-none text-sm"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as any);
              setPage(1);
            }}
            className="hidden md:flex border border-gray-200/100 px-3 py-1 rounded-lg text-sm bg-white"
          >
            <option value="All">Filter: All</option>
            <option value="Active">Active</option>
            <option value="Suspend">Suspend</option>
          </select>

          <button
            onClick={() => navigate("/attendees/add")}
            className="bg-red-500 text-white px-4 py-1 rounded-full text-sm hover:bg-red-600 transition"
          >
            + Add New
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 mb-4 text-sm">
        {["All", "Customer", "Vendor"].map((t) => (
          <button
            key={t}
            onClick={() => {
              setTab(t as any);
              setPage(1);
            }}
            className={`px-4 py-1.5 rounded-full ${
              tab === t
                ? "bg-red-50 text-red-500 font-medium"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-auto bg-white border border-gray-200/100 rounded-xl shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border border-gray-200/100">
            <tr>
              <th className="px-4 py-3" />
              <th className="px-4 py-3 text-left">User Name</th>
              <th className="px-4 py-3 text-left">Contact</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Venue</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {data.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-4 py-3" />
                <td className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={u.avatar}
                    className="w-8 h-8 rounded-full"
                    alt={u.name}
                  />
                  {u.name}
                </td>
                <td className="px-4 py-3">{u.phone}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3 truncate max-w-[150px]">
                  {u.venue}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      u.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={(e) => handleMenuToggle(u.id, e)}
                    className="p-1 rounded-full hover:bg-gray-200"
                  >
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {data.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            No records found.
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-6 text-sm text-gray-500">
        <div>
          Showing{" "}
          <b>{Math.min((page - 1) * perPage + 1, totalRecords)}</b> to{" "}
          <b>{Math.min(page * perPage, totalRecords)}</b> of{" "}
          <b>{totalRecords}</b>
        </div>

        <div className="flex items-center gap-3">
          <button
            disabled={page === 1}
onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="h-9 w-9 border border-gray-200/100 rounded-full"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="h-9 w-9 bg-gray-800 text-white rounded-full flex items-center justify-center">
            {page}
          </div>

        {/* Floating Dropdown Menu */}
{openMenuId && dropdownPosition && (
  <div
    ref={menuRef}
    className="fixed bg-white border border-gray-200/100 rounded-lg shadow-xl text-sm w-44 py-1.5 z-50"
    style={{
      top: dropdownPosition.y,
      left: dropdownPosition.x,
    }}
  >
 <button
  className="w-full text-left px-4 py-2 hover:bg-gray-50 transition font-medium text-gray-700"
  onClick={() => {
   navigate(`/vendor/${openMenuId}`);
    setOpenMenuId(null);
  }}
>
  View Profile
</button>


    <hr className="my-1 border border-gray-200/100" />

    {data.find((u) => u.id === openMenuId)?.status === "Active" ? (
      <button
        className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 transition"
        onClick={() => setStatus(openMenuId, "Suspend")}
      >
        Suspend User
      </button>
    ) : (
      <button
        className="w-full text-left px-4 py-2 hover:bg-green-50 text-green-600 transition"
        onClick={() => setStatus(openMenuId, "Active")}
      >
        Activate User
      </button>
    )}
  </div>
)}

        </div>
      </div>
    </div>
  );
}
