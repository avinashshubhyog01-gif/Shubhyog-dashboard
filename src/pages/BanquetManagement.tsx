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
  const [statusFilter, setStatusFilter] = useState<'All' | Banquet['status']>('All');
  const [openFilter, setOpenFilter] = useState(false);
  const filterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Attach once on mount to avoid timing issues where the handler may run
    // and close the menu while it's being toggled open.
    const onClick = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setOpenFilter(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  useEffect(() => {
    // reset to first page when filters change
    setPage(1);
  }, [statusFilter, query, tab]);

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

    // Apply status filter only when on the "All" tab
    if (tab === 'All' && statusFilter !== 'All') {
      list = list.filter((x) => x.status === statusFilter);
    }

    return list;
  }, [data, tab, query, statusFilter]);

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
          <div className="flex items-center gap-2 border border-gray-200/100 rounded-lg px-3 py-1">
            <Search size={16} className="text-gray-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="outline-none text-sm"
            />
          </div>

          <div ref={filterRef} className="relative items-center">
            <button
              onClick={() => setOpenFilter((s) => !s)}
              className="flex items-center gap-2 border border-gray-200/100 px-3 py-1 rounded-lg"
            >
              <Filter size={16} /> {statusFilter === 'All' ? 'All Status' : statusFilter}
            </button>

            {openFilter && (
              <div className="absolute right-0 mt-2 bg-white border border-gray-200/100 rounded-lg shadow-md text-sm w-44 py-1 z-50 max-h-60 overflow-auto">
                <button className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${statusFilter === 'All' ? 'bg-gray-100' : ''}`} onClick={() => { setStatusFilter('All'); setOpenFilter(false); }}>
                  All
                </button>
                <button className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${statusFilter === 'Approved' ? 'bg-gray-100' : ''}`} onClick={() => { setStatusFilter('Approved'); setOpenFilter(false); }}>
                  Approved
                </button>
                <button className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${statusFilter === 'Pending' ? 'bg-gray-100' : ''}`} onClick={() => { setStatusFilter('Pending'); setOpenFilter(false); }}>
                  Pending
                </button>
                <button className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${statusFilter === 'Reject' ? 'bg-gray-100' : ''}`} onClick={() => { setStatusFilter('Reject'); setOpenFilter(false); }}>
                  Reject
                </button>
              </div>
            )}
          </div>

          {/* <button
            onClick={() => navigate("/banquet-management/add")}
            className="flex items-center gap-2 border border-gray-200 px-3 py-1 rounded-lg"
          >
            + Add
          </button> */}
{/* 
          <button className="flex items-center gap-2 border border-gray-200/100 px-3 py-1 rounded-lg">
            <MoreVertical size={16} />
          </button> */}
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
      <div className="overflow-auto bg-white border border-gray-200/100 rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 border border-gray-200/100">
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
              <tr key={b.id} className="border border-gray-200/100 last:border-b-0 hover:bg-gray-50 relative">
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
                <td className="px-4 py-3 text-center relative">
                  <button
                    onClick={() => setOpenMenuId(openMenuId === b.id ? null : b.id)}
                    className="p-1 rounded hover:bg-gray-100"
                  >
                    <MoreVertical size={16} />
                  </button>

                  {openMenuId === b.id && (
                    <div className="absolute right-4 bg-white border border-gray-200/100 rounded-lg shadow-md text-sm w-40 py-1 z-30">
                      <button
  className="w-full text-left px-4 py-2 hover:bg-gray-100"
onClick={() => navigate(`/content-management/banquet/${b.id}`)}
>
  View Profile
</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => setStatus(b.id, 'Approved')}>
                        Approve
                      </button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => setStatus(b.id, 'Reject')}>
                        Reject
                      </button>
                    </div>
                  )}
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
