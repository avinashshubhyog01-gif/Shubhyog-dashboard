import { useEffect, useMemo, useRef, useState } from "react";
import { MoreVertical, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  fetchBanners,
  updateBannerStatus,
  deleteBanner,
} from "../../services/bannerService";
import { environment } from "../../environments/environment";
import { resolveImageUrl } from "../../utils/image";

/* ================= TYPES ================= */

type BannerStatus = "Active" | "Scheduled" | "Inactive";

type Banner = {
  _id: string;                // ✅ Mongo ID
  image: string;              // "/uploads/xyz.jpg"
  placement: string;
  status: BannerStatus;
  startDate: string;
  endDate: string;
  updatedAt: string;          // ✅ Mongo timestamp
};

/* ================= COMPONENT ================= */

export default function BannerManagement() {
  /* ================= STATE ================= */
  const [data, setData] = useState<Banner[]>([]);
  const [tab, setTab] = useState<"All" | BannerStatus>("All");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const navigate = useNavigate();
  const location = useLocation();

  /* ================= ADD BANNER ================= */
  const handleAdd = () => {
    window.dispatchEvent(
      new CustomEvent("openContentModal", {
        detail: { active: "banner" },
      })
    );

    if (!location.pathname.endsWith("/add")) {
      navigate("/content-management/banner/add");
    }
  };

  /* ================= FETCH BANNERS ================= */
  useEffect(() => {
    fetchBanners({
      page,
      limit: perPage,
      status: tab === "All" ? undefined : tab,
    })
      .then((res) => {
        setData(res.data || []);
      })
      .catch((err) => {
        console.error("Failed to fetch banners:", err);
        setData([]);
      });
  }, [page, tab]);

  /* ================= ACTION MENU ================= */
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [dropdownPosition, setDropdownPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ================= FILTER + PAGINATION ================= */
  const filtered = useMemo(() => {
    if (tab === "All") return data;
    return data.filter((b) => b.status === tab);
  }, [data, tab]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const shown = filtered.slice(
    (page - 1) * perPage,
    page * perPage
  );

  /* ================= ACTIONS ================= */
  const setBannerStatus = async (_id: string, status: BannerStatus) => {
    try {
      await updateBannerStatus(_id, status);
      setData((prev) =>
        prev.map((b) =>
          b._id === _id ? { ...b, status } : b
        )
      );
      setOpenMenuId(null);
    } catch (err) {
      console.error(err);
      alert("Failed to update banner status");
    }
  };

  const handleDelete = async (_id: string) => {
    try {
      await deleteBanner(_id);
      setData((prev) => prev.filter((b) => b._id !== _id));
      setOpenMenuId(null);
    } catch (err) {
      console.error(err);
      alert("Failed to delete banner");
    }
  };

  const handleMenuToggle = (_id: string, e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const menuWidth = 180;

    let x = rect.right - menuWidth;
    if (x < 8) x = rect.left;
    if (x + menuWidth > window.innerWidth) {
      x = Math.max(8, window.innerWidth - menuWidth - 8);
    }

    const y = rect.bottom + window.scrollY + 6;
    setDropdownPosition({ x, y });
    setOpenMenuId((prev) => (prev === _id ? null : _id));
  };

  /* ================= UI ================= */
  return (
    <div className="w-full">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-3 items-center">
          {(["All", "Active", "Scheduled", "Inactive"] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                setTab(t);
                setPage(1);
              }}
              className={`px-3 py-1 rounded-full ${
                tab === t
                  ? "bg-red-50 text-red-500"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-2 bg-red-500 text-white px-4 py-1 rounded-full shadow-sm hover:shadow-md"
        >
          Add New Banner
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-auto bg-white border border-gray-200/100 rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3" />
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
              <tr key={b._id} className="border border-gray-200/100 hover:bg-gray-50">
                <td className="px-4 py-3">
                  <input type="checkbox" />
                </td>

                {/* IMAGE */}
                <td className="px-4 py-3">
      <img
  src={resolveImageUrl(b.image)}
  className="w-[84px] h-[50px] object-cover rounded"
  loading="lazy"
  onError={(e) => {
    (e.currentTarget as HTMLImageElement).src =
      "https://via.placeholder.com/84x50?text=No+Image";
  }}
/>

                </td>

                <td className="px-4 py-3">{b.placement}</td>
                <td className="px-4 py-3">{b.status}</td>
                <td className="px-4 py-3">
                  {new Date(b.startDate).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  {new Date(b.endDate).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  {b.updatedAt
                    ? new Date(b.updatedAt).toLocaleDateString()
                    : "-"}
                </td>

                <td className="px-4 py-3 text-center">
                  <button
                    onClick={(e) => handleMenuToggle(b._id, e)}
                    className="p-1 rounded hover:bg-gray-100"
                  >
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {shown.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center py-6 text-gray-400">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* FLOATING MENU */}
      {openMenuId && dropdownPosition && (
        <div
          ref={menuRef}
          className="fixed bg-white border border-gray-200/100 rounded-lg shadow text-sm w-48 py-1 z-50"
          style={{ top: dropdownPosition.y, left: dropdownPosition.x }}
        >
          <button
            className="w-full px-4 py-2 text-left hover:bg-gray-100"
            onClick={() => setBannerStatus(openMenuId, "Inactive")}
          >
            Deactivate
          </button>
          <button
            className="w-full px-4 py-2 text-left hover:bg-gray-100"
            onClick={() => setBannerStatus(openMenuId, "Active")}
          >
            Activate
          </button>
          <button
            className="w-full px-4 py-2 text-left hover:bg-red-50 text-red-600"
            onClick={() => handleDelete(openMenuId)}
          >
            Delete
          </button>
        </div>
      )}

      {/* FOOTER */}
      <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
        <div>
          Showing {(page - 1) * perPage + 1} to{" "}
          {Math.min(page * perPage, filtered.length)} out of{" "}
          {filtered.length}
        </div>

        <div className="flex items-center gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="h-8 w-8 border border-gray-200/100 rounded-full flex items-center justify-center"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="h-8 w-8 bg-gray-800 text-white rounded-full flex items-center justify-center">
            {page}
          </div>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="h-8 w-8 border border-gray-200/100 rounded-full flex items-center justify-center"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
