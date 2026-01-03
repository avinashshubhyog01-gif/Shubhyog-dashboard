import React, { useEffect, useMemo, useRef, useState } from "react";
import { MoreVertical, Search, Filter, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

type User = {
  id: string;
  name: string;
  phone: string;
  email: string;
  venue?: string;
  status: "Active" | "Suspend";
  avatar?: string;
};

const seed: User[] = [
  { id: "1", name: "Aman Sharma", phone: "77102304050", email: "AmanSh@gmail.com", venue: "Aman Banquet Hall", status: "Active", avatar: "https://i.pravatar.cc/40?img=2" },
  { id: "2", name: "Ram Kapoor", phone: "777908070605", email: "RamKp@gmail.com", venue: "Golden Leaf Banquet", status: "Active", avatar: "https://i.pravatar.cc/40?img=3" },
  { id: "3", name: "Esha Gupta", phone: "992134567890", email: "Eshagup@gmail.com", venue: "The Grand Horizon B..", status: "Suspend", avatar: "https://i.pravatar.cc/40?img=4" },
  { id: "4", name: "Haminder Singh", phone: "771023233445", email: "Singh29@gmail.com", venue: "N J J Marriage Garden", status: "Active", avatar: "https://i.pravatar.cc/40?img=6" },
  { id: "5", name: "Manoj Kumar", phone: "862802345000", email: "maoji1ku@gmail.com", venue: "M J J Marriage Garden", status: "Suspend", avatar: "https://i.pravatar.cc/40?img=7" },
  { id: "6", name: "Rajesh Kumar", phone: "62302560003", email: "Rajeshku@gmail.com", venue: "Kumar Garden Resort", status: "Active", avatar: "https://i.pravatar.cc/40?img=1" },
  { id: "7", name: "Aman Shah", phone: "771023233445", email: "Aman90@gmail.com", venue: "Shah Ji Marriage Garden", status: "Active", avatar: "https://i.pravatar.cc/40?img=8" },
  { id: "8", name: "Rajesh Kumar", phone: "771066660445", email: "Raj23322@gmail.com", venue: "Jannat Marriage Hall", status: "Suspend", avatar: "https://i.pravatar.cc/40?img=9" },
  { id: "9", name: "Salman Ali", phone: "771023299801", email: "Ali786@gmail.com", venue: "Ali Ji Marriage Garden", status: "Active", avatar: "https://i.pravatar.cc/40?img=10" },
  { id: "10", name: "Atul Shah", phone: "771023232950", email: "Atulji@gmail.com", venue: "Roya Shah Ji Marriage..", status: "Active", avatar: "https://i.pravatar.cc/40?img=12" },
  { id: "11", name: "Salman Khokkar", phone: "771023909862", email: "Salmanji@gmail.com", venue: "Vista In Banquet Hall", status: "Active", avatar: "https://i.pravatar.cc/40?img=11" },
];

export default function UserManagement() {
  const navigate = useNavigate();
  const [data, setData] = useState<User[]>(seed);

  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"All" | "Customer" | "Vendor">("All");
  const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Suspend">("All");

  const [page, setPage] = useState(1);
  const perPage = 10;

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [dropdownPosition, setDropdownPosition] = useState<{ x: number; y: number } | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filtered = useMemo(() => {
    let list = data;

    if (tab === "Customer") list = list.filter((x) => Number(x.id) % 2 === 0);
    if (tab === "Vendor") list = list.filter((x) => Number(x.id) % 2 === 1);

    if (statusFilter !== "All") list = list.filter((x) => x.status === statusFilter);

    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (x) =>
          x.name.toLowerCase().includes(q) ||
          x.email.toLowerCase().includes(q) ||
          x.phone.includes(q) ||
          (x.venue || "").toLowerCase().includes(q)
      );
    }
    return list;
  }, [data, tab, statusFilter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const shown = filtered.slice((page - 1) * perPage, page * perPage);

  const setStatus = (id: string, status: User["status"]) => {
    setData((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
    setOpenMenuId(null);
  };

  const handleMenuToggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Stop event bubbling
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const menuWidth = 160;
    let x = rect.right - menuWidth;
    if (x < 8) x = rect.left;
    if (x + menuWidth > window.innerWidth) x = Math.max(8, window.innerWidth - menuWidth - 8);
    const y = rect.bottom + window.scrollY + 6;
    setDropdownPosition({ x, y });
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="p-6 w-full overflow-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-800">User Management / {tab}</h2>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-1 bg-white">
            <Search size={16} className="text-gray-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="outline-none text-sm"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="hidden md:flex items-center gap-2 border border-gray-200 px-3 py-1 rounded-lg text-sm bg-white outline-none cursor-pointer"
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
      <div className="flex gap-3 items-center mb-4 text-sm">
        {["All", "Customer", "Vendor"].map((t) => (
          <button
            key={t}
            onClick={() => { setTab(t as any); setPage(1); }}
            className={`px-4 py-1.5 rounded-full transition-colors ${
              tab === t ? "bg-red-50 text-red-500 font-medium" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Table Container */}
      <div className="overflow-auto bg-white border border-gray-200 rounded-xl shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 w-10"><input type="checkbox" className="rounded border-gray-300" /></th>
              <th className="px-4 py-3 text-left font-semibold">User Name</th>
              <th className="px-4 py-3 text-left font-semibold">Contact Number</th>
              <th className="px-4 py-3 text-left font-semibold">Email Id</th>
              <th className="px-4 py-3 text-left font-semibold">Venue Name</th>
              <th className="px-4 py-3 text-left font-semibold">Status</th>
              <th className="px-4 py-3 text-center font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {shown.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3"><input type="checkbox" className="rounded border-gray-300" /></td>
                <td className="px-4 py-3 flex items-center gap-3">
                  <img src={u.avatar} className="w-8 h-8 rounded-full object-cover border border-gray-100" alt={u.name} />
                  <span className="font-medium text-gray-900">{u.name}</span>
                </td>
                <td className="px-4 py-3 text-gray-600">{u.phone}</td>
                <td className="px-4 py-3 text-gray-600">{u.email}</td>
                <td className="px-4 py-3 text-gray-600 truncate max-w-[150px]">{u.venue}</td>
                <td className="px-4 py-3">
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide uppercase ${
                    u.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={(e) => handleMenuToggle(u.id, e)}
                    className="p-1 rounded-full hover:bg-gray-200 transition text-gray-500"
                  >
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-10 text-gray-400">No records found.</div>
        )}
      </div>

      {/* Floating Dropdown Menu */}
      {openMenuId && dropdownPosition && (
        <div
          ref={menuRef}
          className="fixed bg-white border border-gray-200 rounded-lg shadow-xl text-sm w-44 py-1.5 z-50 animate-in fade-in zoom-in duration-75"
          style={{ top: dropdownPosition.y, left: dropdownPosition.x }}
        >
          <button
            className="w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors font-medium text-gray-700"
            onClick={() => {
              navigate(`/content-management/vender/${openMenuId}`);
              setOpenMenuId(null);
            }}
          >
            View Profile
          </button>

          <hr className="my-1 border-gray-100" />

          {data.find((d) => d.id === openMenuId)?.status === "Active" ? (
            <button
              className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 transition-colors"
              onClick={() => setStatus(openMenuId!, "Suspend")}
            >
              Suspend User
            </button>
          ) : (
            <button
              className="w-full text-left px-4 py-2 hover:bg-green-50 text-green-600 transition-colors"
              onClick={() => setStatus(openMenuId!, "Active")}
            >
              Activate User
            </button>
          )}
        </div>
      )}

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4 text-sm text-gray-500">
        <div>
          Showing <span className="font-semibold text-gray-800">{Math.min((page - 1) * perPage + 1, filtered.length)}</span> to{" "}
          <span className="font-semibold text-gray-800">{Math.min(page * perPage, filtered.length)}</span> of{" "}
          <span className="font-semibold text-gray-800">{filtered.length}</span> records
        </div>

        <div className="flex items-center gap-3">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="h-9 w-9 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 disabled:opacity-40 transition"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="h-9 w-9 rounded-full flex items-center justify-center bg-gray-800 text-white font-medium shadow-sm">
            {page}
          </div>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="h-9 w-9 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 disabled:opacity-40 transition"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}