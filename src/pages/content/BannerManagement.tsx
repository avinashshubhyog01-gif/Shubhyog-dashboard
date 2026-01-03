import React, { useEffect, useMemo, useRef, useState } from "react";
import { Filter, MoreVertical, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

type Banner = {
  id: string;
  image: string;
  placement: string;
  status: "Active" | "Scheduled" | "Inactive";
  startDate: string;
  endDate: string;
  lastUpdated: string;
};

const seed: Banner[] = Array.from({ length: 22 }).map((_, i) => ({
  id: String(i + 1),
  image: `https://picsum.photos/seed/banner${i + 1}/120/70`,
  placement: i % 3 === 0 ? "Homepage" : i % 3 === 1 ? "Footers" : "Homepage",
  status: i % 4 === 0 ? "Inactive" : i % 3 === 0 ? "Scheduled" : "Active",
  startDate: "Oct-12-2024",
  endDate: "Oct-14-2024",
  lastUpdated: `0${(i % 30) + 1}/10/2024`,
}));

export default function BannerManagement() {
  const [data, setData] = useState<Banner[]>(seed);
  const [tab, setTab] = useState<"All" | "Active" | "Scheduled" | "Inactive">("All");
  const [page, setPage] = useState(1);
  const perPage = 10;
  const navigate = useNavigate();
  const location = useLocation();

  const handleAdd = () => {
    const target = '/content-management/banner/add';
    console.log('[BannerManagement] Add clicked, navigating to', target, 'current:', location.pathname);
    try {
      // dispatch a custom event so ContentManagement can open the modal immediately
      try {
        window.dispatchEvent(new CustomEvent('openContentModal', { detail: { active: 'banner' } }));
      } catch (e) {
        /* no-op if CustomEvent not supported */
      }

      navigate(target);
      // small fallback in case navigate silently fails in some envs
      setTimeout(() => {
        if (!window.location.pathname.endsWith('/add')) {
          window.history.pushState({}, '', target);
          window.dispatchEvent(new PopStateEvent('popstate'));
          // also try to open via event as a second fallback
          window.dispatchEvent(new CustomEvent('openContentModal', { detail: { active: 'banner' } }));
        }
      }, 100);
    } catch (err) {
      console.error('[BannerManagement] navigate failed, falling back to location.href', err);
      try {
        window.dispatchEvent(new CustomEvent('openContentModal', { detail: { active: 'banner' } }));
      } catch (e) {}
      window.location.href = target;
    }
  };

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
    if (tab === "Active") list = list.filter((x) => x.status === "Active");
    if (tab === "Scheduled") list = list.filter((x) => x.status === "Scheduled");
    if (tab === "Inactive") list = list.filter((x) => x.status === "Inactive");
    return list;
  }, [data, tab]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const shown = filtered.slice((page - 1) * perPage, page * perPage);

  const setBannerStatus = (id: string, status: Banner["status"]) => {
    setData((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    setOpenMenuId(null);
  };

  const handleMenuToggle = (id: string, e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const menuWidth = 180;
    let x = rect.right - menuWidth;
    if (x < 8) x = rect.left;
    if (x + menuWidth > window.innerWidth) x = Math.max(8, window.innerWidth - menuWidth - 8);
    const y = rect.bottom + window.scrollY + 6;
    setDropdownPosition({ x, y });
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-3 items-center">
          {(["All", "Active", "Scheduled", "Inactive"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t as any)}
              className={`px-3 py-1 rounded-full ${tab === t ? "bg-red-50 text-red-500" : "bg-gray-100 text-gray-600"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {/* <button className="hidden md:flex items-center gap-2 border border-gray-200/100 px-3 py-1 rounded-lg">
            <Filter size={16} /> Filter
          </button> */}
          <button type="button" onClick={handleAdd} className="flex items-center gap-2 bg-red-500 text-white px-4 py-1 rounded-full shadow-sm hover:shadow-md">
            <span>Add New Banner</span>
          </button>
        </div>
      </div>

      <div className="overflow-auto bg-white border border-gray-200/100 rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 border border-gray-200/100">
            <tr>
              <th className="px-4 py-3"><input type="checkbox" /></th>
              <th className="px-4 py-3 text-left">Banner</th>
              <th className="px-4 py-3 text-left">Placement</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Start Date</th>
              <th className="px-4 py-3 text-left">End Date</th>
              <th className="px-4 py-3 text-left">Last Updated</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {shown.map((b) => (
              <tr key={b.id} className="border border-gray-200/100 last:border-b-0 hover:bg-gray-50">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3 flex items-center gap-3">
                  <img src={b.image} alt="banner" className="w-[84px] h-[50px] object-cover rounded" />
                </td>
                <td className="px-4 py-3">{b.placement}</td>
                <td className="px-4 py-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${b.status === 'Active' ? 'text-green-600 bg-green-100' : b.status === 'Scheduled' ? 'text-blue-600 bg-blue-100' : 'text-red-600 bg-red-100'}`}>
                    {b.status}
                  </span>
                </td>
                <td className="px-4 py-3">{b.startDate}</td>
                <td className="px-4 py-3">{b.endDate}</td>
                <td className="px-4 py-3">{b.lastUpdated}</td>
                <td className="px-4 py-3 text-center">
                  <button onClick={(e) => handleMenuToggle(b.id, e)} className="p-1 rounded hover:bg-gray-100">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center py-6 text-gray-400">No records found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Floating menu */}
      {openMenuId && dropdownPosition && (
        <div ref={menuRef} className="fixed bg-white border border-gray-200/100 rounded-lg shadow-md text-sm w-48 py-1 z-50" style={{ top: dropdownPosition.y, left: dropdownPosition.x }}>
          {/* <button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => { alert('Edit ' + openMenuId); setOpenMenuId(null); }}>
            Edit
          </button> */}
          <button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => { setBannerStatus(openMenuId!, 'Inactive'); }}>
            Deactivate
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => { setBannerStatus(openMenuId!, 'Active'); }}>
            Activate
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600" onClick={() => { setData((prev) => prev.filter(p => p.id !== openMenuId)); setOpenMenuId(null); }}>
            Delete
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
        <div>Showing {Math.min((page - 1) * perPage + 1, filtered.length)} to {Math.min(page * perPage, filtered.length)} out of {filtered.length} records</div>

        <div className="flex items-center gap-2">
          <button disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="h-8 w-8 border rounded-full flex items-center justify-center"> <ChevronLeft size={16} /></button>
          <div className="h-8 w-8 border border-gray-200/100 rounded-full flex items-center justify-center bg-gray-800 text-white">{page}</div>
          <button disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="h-8 w-8 border rounded-full flex items-center justify-center"> <ChevronRight size={16} /></button>
        </div>
      </div>
    </div>

  );
}
