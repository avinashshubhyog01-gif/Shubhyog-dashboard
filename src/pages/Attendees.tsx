import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Attendee {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  img: string;
}

export default function Attendees() {
  const navigate = useNavigate();
  const [attendees, setAttendees] = useState<Attendee[]>(seed);

  const [page] = useState(1);
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [dropdownPosition, setDropdownPosition] = useState<{ x: number; y: number } | null>(null);

  const perPage = 10;
  const rows = attendees.slice((page - 1) * perPage, page * perPage);

  const handleMenuToggle = (id: number, e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const x = rect.left - 100; // shift left
    const y = rect.bottom + 6; // show under 3-dot button

    setDropdownPosition({ x, y });
    setOpenMenu(openMenu === id ? null : id);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this attendee?")) {
      // DEMO MODE: Backend API call commented out
      // In production, send delete request to API
      setAttendees((prev) => prev.filter((a) => a.id !== id));
    }
    setOpenMenu(null);
  };

  const handleEdit = (id: number) => {
    navigate(`/attendees/edit/${id}`);
    setOpenMenu(null);
  };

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
            <th className="p-3"><input type="checkbox" /></th>
            <th className="p-3 text-left">Attendee Name</th>
            <th className="p-3 text-left">Mobile Number</th>
            <th className="p-3 text-left">Email Address</th>
            <th className="p-3 text-left">Address</th>
            <th className="p-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((a) => (
            <tr key={a.id} className="border border-gray-200/100 hover:bg-gray-50 relative">
              <td className="p-3"><input type="checkbox" /></td>

              <td className="p-3 flex items-center gap-2">
                <img src={a.img} className="w-8 h-8 rounded-full object-cover" />
                {a.name}
              </td>

              <td className="p-3">{a.phone}</td>
              <td className="p-3">{a.email}</td>
              <td className="p-3">{a.address}</td>

              <td className="p-3 text-right">
                <button
                  onClick={(e) => handleMenuToggle(a.id, e)}
                  className="p-1 rounded hover:bg-gray-200"
                >
                  ⋮
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* FIXED POSITION MENU (always on top) */}
      {openMenu !== null && dropdownPosition && (
        <div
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

const seed: Attendee[] = [
  {
    id: 1,
    name: "Neha Kumari",
    phone: "+91 87950 01111",
    email: "neha.sha.mrc@gmail.com",
    address: "23 Harmu Road, Ranchi, Jharkhand – 834002",
    img: "https://i.pravatar.cc/40?img=1",
  },
];
