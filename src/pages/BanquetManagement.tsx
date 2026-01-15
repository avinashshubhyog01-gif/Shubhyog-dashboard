import { useState, useRef, useEffect } from "react";
import {
  MoreVertical,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  fetchBanquets,
  updateBanquetStatus,

} from "../services/banquetService";
import type { Banquet } from "../services/banquetService";

export default function BanquetManagement() {
  const navigate = useNavigate();

  /* ---------------- STATE ---------------- */
  const [data, setData] = useState<Banquet[]>([]);
  const [total, setTotal] = useState(0);

  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"All" | "Active" | "New">("All");
  const [statusFilter, setStatusFilter] =
    useState<"All" | Banquet["status"]>("All");

  const [page, setPage] = useState(1);
  const perPage = 10;

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [openFilter, setOpenFilter] = useState(false);
  const filterRef = useRef<HTMLDivElement | null>(null);

  /* ---------------- CLICK OUTSIDE FILTER ---------------- */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setOpenFilter(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);
  

  /* ---------------- RESET PAGE ON FILTER CHANGE ---------------- */
  useEffect(() => {
    setPage(1);
  }, [query, tab, statusFilter]);

  /* ---------------- FETCH BANQUETS ---------------- */
  useEffect(() => {
    const loadBanquets = async () => {
      try {
        const res = await fetchBanquets({
          page,
          limit: perPage,
          search: query,
          tab,
          status: statusFilter,
        });

        setData(res.data);
        setTotal(res.pagination.total);
      } catch (error: any) {
        console.error("Failed to load banquets:", error.message);
      }
    };

    loadBanquets();
  }, [page, query, tab, statusFilter]);

  /* ---------------- PAGINATION ---------------- */
  const totalPages = Math.max(1, Math.ceil(total / perPage));

  /* ---------------- STATUS UPDATE ---------------- */
  const setStatus = async (id: string, status: Banquet["status"]) => {
    try {
      await updateBanquetStatus(id, status);
      setData((prev) =>
        prev.map((p) => (p._id === id ? { ...p, status } : p))
      );
      setOpenMenuId(null);
    } catch (error: any) {
      alert(error.message || "Failed to update status");
    }
  };

  return (
    <div className="p-6 w-full overflow-auto">
      {/* TOP BAR */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-800">
          Banquet Management
        </h2>

        <div className="flex items-center gap-3">
          {/* SEARCH */}
          <div className="flex items-center gap-2 border border-gray-200/100 rounded-lg px-3 py-1">
            <Search size={16} className="text-gray-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="outline-none text-sm"
            />
          </div>

          {/* FILTER */}
          <div ref={filterRef} className="relative">
            <button
              onClick={() => setOpenFilter((s) => !s)}
              className="flex items-center gap-2 border border-gray-200/100 px-3 py-1 rounded-lg"
            >
              <Filter size={16} />{" "}
              {statusFilter === "All" ? "All Status" : statusFilter}
            </button>

            {openFilter && (
              <div className="absolute right-0 mt-2 bg-white border border-gray-200/100 rounded-lg shadow-md text-sm w-44 py-1 z-50">
                {["All", "Approved", "Pending", "Reject"].map((s) => (
                  <button
                    key={s}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${
                      statusFilter === s ? "bg-gray-100" : ""
                    }`}
                    onClick={() => {
                      setStatusFilter(s as any);
                      setOpenFilter(false);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="flex gap-3 items-center mb-4">
        {[
          { label: "All", value: "All" },
          { label: "Active", value: "Active" },
          { label: "New Request For Approval", value: "New" },
        ].map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value as any)}
            className={`px-3 py-1 rounded-full ${
              tab === t.value
                ? "bg-red-50 text-red-500"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <div className="overflow-auto bg-white border border-gray-200/100 rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3"></th>
              <th className="px-4 py-3 text-left">Banquet Owner Name</th>
              <th className="px-4 py-3 text-left">Contact Number</th>
              <th className="px-4 py-3 text-left">Email Id</th>
              <th className="px-4 py-3 text-left">Venue Name</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((b) => (
              <tr
                key={b._id}
                className="border border-gray-200/100 hover:bg-gray-50 relative"
              >
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={b.avatar || "https://i.pravatar.cc/40"}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="font-medium">{b.owner}</div>
                </td>
                <td className="px-4 py-3">{b.phone}</td>
                <td className="px-4 py-3">{b.email}</td>
                <td className="px-4 py-3">{b.venue}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      b.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : b.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {b.status}
                  </span>
                </td>

                <td className="px-4 py-3 text-center relative">
                  <button
                    onClick={() =>
                      setOpenMenuId(openMenuId === b._id ? null : b._id)
                    }
                    className="p-1 rounded hover:bg-gray-100"
                  >
                    <MoreVertical size={16} />
                  </button>

                  {openMenuId === b._id && (
                    <div className="absolute right-4 bg-white border border-gray-200/100 rounded-lg shadow-md text-sm w-40 py-1 z-30">
                      <button
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                        onClick={() =>
                          navigate(`/content-management/banquet/${b._id}`)
                        }
                      >
                        View Profile
                      </button>
                      <button
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                        onClick={() => setStatus(b._id, "Approved")}
                      >
                        Approve
                      </button>
                      <button
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                        onClick={() => setStatus(b._id, "Reject")}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}

            {data.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="text-center py-6 text-gray-400"
                >
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* FOOTER */}
      <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
        <div>
          Showing {(page - 1) * perPage + 1} to{" "}
          {Math.min(page * perPage, total)} out of {total} records
        </div>

        <div className="flex items-center gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="h-8 w-8 border border-gray-200/100 rounded-full flex items-center justify-center"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="h-8 w-8 border border-gray-200/100 rounded-full flex items-center justify-center bg-gray-800 text-white">
            {page}
          </div>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="h-8 w-8 border border-gray-200/100 rounded-full flex items-center justify-center"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
