import { useMemo, useState, useRef, useEffect } from "react";
import { MoreVertical, Search, Filter, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Banquet = {
  id: string;
  owner: string;
  phone: string;
  email: string;
  venue: string;
  status: "Approved" | "Pending" | "Reject";
  avatar?: string;
};

const seed: Banquet[] = [
  { id: "1", owner: "Rajesh Kumar", phone: "77102323445", email: "Rajeshku@gmail.com", venue: "N J J Marriage Garden", status: "Approved", avatar: "https://i.pravatar.cc/40?img=1" },
  { id: "2", owner: "Aman Sharma", phone: "771023034050", email: "Amansh@gmail.com", venue: "Aman Banquet Hall", status: "Pending", avatar: "https://i.pravatar.cc/40?img=2" },
  { id: "3", owner: "Ram Kapoor", phone: "777908070605", email: "RamkP@gmail.com", venue: "Golden Leaf Banquet", status: "Approved", avatar: "https://i.pravatar.cc/40?img=3" },
  { id: "4", owner: "Esha Gupta", phone: "992134567890", email: "Eshagup@gmail.com", venue: "The Grand Horizon Banquet", status: "Reject", avatar: "https://i.pravatar.cc/40?img=4" },
  { id: "5", owner: "Rajesh Khanna", phone: "881234561011", email: "Rajesh12@gmail.com", venue: "Green Valley Celebration", status: "Approved", avatar: "https://i.pravatar.cc/40?img=5" },
  { id: "6", owner: "Haminder Singh", phone: "771023233445", email: "Singh29@gmail.com", venue: "N J J Marriage Garden", status: "Pending", avatar: "https://i.pravatar.cc/40?img=6" },
  { id: "7", owner: "Prem Chopra", phone: "771023233445", email: "Chopraji@gmail.com", venue: "Ranchi Haveli Banquet", status: "Reject", avatar: "https://i.pravatar.cc/40?img=7" },
  { id: "8", owner: "Sham Sharma", phone: "779992121220", email: "Ssharma@gmail.com", venue: "Royal Vista Banquet", status: "Approved", avatar: "https://i.pravatar.cc/40?img=8" },
  { id: "9", owner: "Ranveer Kapoor", phone: "771023233445", email: "Kapoor123@gmail.com", venue: "Royal Inn Banquet Hall", status: "Pending", avatar: "https://i.pravatar.cc/40?img=9" },
  { id: "10", owner: "Vaneet kaur", phone: "980500989080", email: "vaneetn@gmail.com", venue: "VK Marriage Garden", status: "Approved", avatar: "https://i.pravatar.cc/40?img=10" },
];

export default function BanquetManagement() {
  const navigate = useNavigate();
  const [data, setData] = useState<Banquet[]>(seed);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"All" | "Active" | "New">("All");
  const [page, setPage] = useState(1);
  const perPage = 10;
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [dropdownPosition, setDropdownPosition] = useState<{ x: number; y: number } | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const handleMenuToggle = (id: string, e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    // Try to position the menu to the right edge of the button but keep it inside viewport
    const menuWidth = 160;
    let x = rect.right - menuWidth;
    if (x < 8) x = rect.left;
    if (x + menuWidth > window.innerWidth) x = Math.max(8, window.innerWidth - menuWidth - 8);
    const y = rect.bottom + window.scrollY + 6;
    setDropdownPosition({ x, y });
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filtered = useMemo(() => {
    let list = data;
    if (tab === "Active") list = list.filter((x) => x.status === "Approved");
    if (tab === "New") list = list.filter((x) => x.status === "Pending");
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (x) =>
          x.owner.toLowerCase().includes(q) ||
          x.email.toLowerCase().includes(q) ||
          x.phone.includes(q) ||
          x.venue.toLowerCase().includes(q)
      );
    }
    return list;
  }, [data, tab, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const shown = filtered.slice((page - 1) * perPage, page * perPage);

  const setStatus = (id: string, status: Banquet["status"]) => {
    // DEMO MODE: Backend API call commented out
    // In production, send status update to API
    setData((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
    setOpenMenuId(null);
  };

  return (
    <div className="p-6 w-full overflow-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-800">Banquet Management</h2>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-1">
            <Search size={16} className="text-gray-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="outline-none text-sm"
            />
          </div>

          <button className="hidden md:flex items-center gap-2 border border-gray-200 px-3 py-1 rounded-lg">
            <Filter size={16} /> Filter
          </button>

          <button
            onClick={() => navigate("/banquet-management/add")}
            className="flex items-center gap-2 border border-gray-200 px-3 py-1 rounded-lg"
          >
            + Add
          </button>

          <button className="flex items-center gap-2 border border-gray-200 px-3 py-1 rounded-lg">
            <MoreVertical size={16} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 items-center mb-4">
        <button
          onClick={() => setTab("All")}
          className={`px-3 py-1 rounded-full ${tab === "All" ? "bg-red-50 text-red-500" : "bg-gray-100 text-gray-600"}`}
        >
          All
        </button>
        <button
          onClick={() => setTab("Active")}
          className={`px-3 py-1 rounded-full ${tab === "Active" ? "bg-red-50 text-red-500" : "bg-gray-100 text-gray-600"}`}
        >
          Active
        </button>
        <button
          onClick={() => setTab("New")}
          className={`px-3 py-1 rounded-full ${tab === "New" ? "bg-red-50 text-red-500" : "bg-gray-100 text-gray-600"}`}
        >
          New Request For Approval
        </button>
      </div>

      {/* Table */}
      <div className="overflow-auto bg-white border border-gray-200 rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 border-b">
            <tr>
              <th className="px-4 py-3"><input type="checkbox" /></th>
              <th className="px-4 py-3 text-left">Banquet Owner Name</th>
              <th className="px-4 py-3 text-left">Contact Number</th>
              <th className="px-4 py-3 text-left">Email Id</th>
              <th className="px-4 py-3 text-left">Venu Name</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((b) => (
              <tr key={b.id} className="border-b last:border-b-0 hover:bg-gray-50 relative">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3 flex items-center gap-3">
                  <img src={b.avatar} className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <div className="font-medium">{b.owner}</div>
                  </div>
                </td>
                <td className="px-4 py-3">{b.phone}</td>
                <td className="px-4 py-3">{b.email}</td>
                <td className="px-4 py-3">{b.venue}</td>
                <td className="px-4 py-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${b.status === "Approved" ? "bg-green-100 text-green-700" : b.status === "Pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`}>
                    {b.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={(e) => handleMenuToggle(b.id, e)}
                    className="p-1 rounded hover:bg-gray-100"
                  >
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-6 text-gray-400">No records found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Floating Action Menu */}
      {openMenuId && dropdownPosition && (
        <div
          ref={menuRef}
          className="fixed bg-white border border-gray-200 rounded-lg shadow-md text-sm w-40 py-1 z-50"
          style={{ top: dropdownPosition.y, left: dropdownPosition.x }}
        >
          <button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => { alert('View ' + openMenuId); setOpenMenuId(null); }}>
            View
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => { setStatus(openMenuId!, 'Approved'); }}>
            Approve
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => { setStatus(openMenuId!, 'Reject'); }}>
            Reject
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
        <div>Showing {Math.min((page - 1) * perPage + 1, filtered.length)} to {Math.min(page * perPage, filtered.length)} out of {filtered.length} records</div>

        <div className="flex items-center gap-2">
          <button disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="h-8 w-8 border rounded-full flex items-center justify-center"> <ChevronLeft size={16} /></button>
          <div className="h-8 w-8 border rounded-full flex items-center justify-center bg-gray-800 text-white">{page}</div>
          <button disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="h-8 w-8 border rounded-full flex items-center justify-center"> <ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  );
}
