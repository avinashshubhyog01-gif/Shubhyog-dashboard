import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { environment } from "../environments/environment";
import {
  fetchAttendees,
  deleteAttendee,
} from "../services/attendeeService";

/* ================= TYPES ================= */

interface Attendee {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  image?: string;
}

export default function Attendees() {
  const navigate = useNavigate();

  const [attendees, setAttendees] = useState<Attendee[]>([]);
  const [page, setPage] = useState(1);
  const perPage = 10;

  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [dropdownPosition, setDropdownPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const menuRef = useRef<HTMLDivElement | null>(null);

  /* ================= FETCH ================= */

  useEffect(() => {
    fetchAttendees(page, perPage)
      .then((res) => setAttendees(res.data))
      .catch(() => setAttendees([]));
  }, [page]);

  /* ================= CLOSE MENU ================= */

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ================= ACTION MENU ================= */

  const handleMenuToggle = (id: string, e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setDropdownPosition({
      x: rect.left - 100,
      y: rect.bottom + 6,
    });
    setOpenMenu(openMenu === id ? null : id);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this attendee?"))
      return;

    try {
      await deleteAttendee(id);
      setAttendees((prev) => prev.filter((a) => a._id !== id));
    } catch {
      alert("Failed to delete attendee");
    }
    setOpenMenu(null);
  };

  const handleEdit = (id: string) => {
    navigate(`/attendees/edit/${id}`);
    setOpenMenu(null);
  };

  const rows = attendees.slice((page - 1) * perPage, page * perPage);

  /* ================= RENDER ================= */

  return (
    <div className="flex-1 p-6 overflow-y-auto relative">
      {/* Header */}
      <div className="flex justify-end items-center mb-6">
        <button
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full"
          onClick={() => navigate("/attendees/add")}
        >
          + Add New Attendee
        </button>
      </div>

      <table className="w-full text-sm rounded-xl border overflow-hidden bg-white">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="p-3">
              <input type="checkbox" />
            </th>
            <th className="p-3 text-left">Attendee Name</th>
            <th className="p-3 text-left">Mobile Number</th>
            <th className="p-3 text-left">Email Address</th>
            <th className="p-3 text-left">Address</th>
            <th className="p-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((a) => (
            <tr
              key={a._id}
              className="border border-gray-200/100 hover:bg-gray-50 relative"
            >
              <td className="p-3">
                <input type="checkbox" />
              </td>

              <td className="p-3 flex items-center gap-2">
                <img
                  src={
                    a.image
                      ? `${environment.apiUrl}${a.image}`
                      : "https://i.pravatar.cc/40"
                  }
                  className="w-8 h-8 rounded-full object-cover"
                />
                {a.name}
              </td>

              <td className="p-3">{a.phone}</td>
              <td className="p-3">{a.email || "—"}</td>
              <td className="p-3">{a.address || "—"}</td>

              <td className="p-3 text-right">
                <button
                  onClick={(e) => handleMenuToggle(a._id, e)}
                  className="p-1 rounded hover:bg-gray-200"
                >
                  ⋮
                </button>
              </td>
            </tr>
          ))}

          {rows.length === 0 && (
            <tr>
              <td colSpan={6} className="text-center py-6 text-gray-400">
                No attendees found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* ACTION MENU */}
      {openMenu && dropdownPosition && (
        <div
          ref={menuRef}
          className="fixed bg-white border rounded-lg shadow-lg text-sm w-36 z-[9999]"
          style={{ top: dropdownPosition.y, left: dropdownPosition.x }}
        >
          <button
            onClick={() => handleEdit(openMenu)}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
          >
            ✏ Edit
          </button>
          <button
            onClick={() => handleDelete(openMenu)}
            className="block w-full text-left px-4 py-2 hover:bg-red-100 text-red-600"
          >
            🗑 Delete
          </button>
        </div>
      )}
    </div>
  );
}
