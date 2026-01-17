import { useEffect, useState } from "react";
import { Calendar, Filter, Plus, Edit, Trash2, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { fetchVenues, deleteVenue } from "../services/venueService";
import { environment } from "../environments/environment";

/* ---------------- TYPES ---------------- */
type VenueUI = {
  id: string;
  name: string;
  category: string;
  image: string;
  address: string;
  price: string;
};

/* ---------------- IMAGE RESOLVER ---------------- */
/* 🔥 Single source of truth for image URLs */
const resolveImageUrl = (image?: string) => {
  if (!image) return "https://via.placeholder.com/400x300?text=No+Image";

  if (image.startsWith("http")) return image;

  if (image.startsWith("/uploads")) {
    return `${environment.apiUrl}${image}`;
  }

  return `${environment.apiUrl}/uploads/${image}`;
};

const Venues = () => {
  const navigate = useNavigate();
  const [venueList, setVenueList] = useState<VenueUI[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  /* ---------------- LOAD VENUES ---------------- */
  const loadVenues = async () => {
    try {
      const res = await fetchVenues({ page, limit: 10 });

      const formatted: VenueUI[] = res.data.map((v: any) => ({
        id: v._id,
        name: v.name,
        category: v.category,
        image: resolveImageUrl(v.image),
        address: v.address,
        price: `₹${Number(v.price || 0).toLocaleString("en-IN")}`,
      }));

      setVenueList(formatted);
      setTotal(res.pagination?.total || 0);
    } catch (error: any) {
      console.error("Failed to load venues:", error.message);
    }
  };

  useEffect(() => {
    loadVenues();
  }, [page]);

  /* ---------------- DELETE ---------------- */
  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this venue?")) return;

    try {
      await deleteVenue(id);
      setVenueList((prev) => prev.filter((v) => v.id !== id));
    } catch (error: any) {
      alert(error.message || "Failed to delete venue");
    }
  };

  return (
    <div className="w-full p-6">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
            October 2025
            <Calendar size={16} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
            <Filter size={16} />
            Filter
          </button>

          <button
            onClick={() => navigate("/venues/add")}
            className="flex items-center gap-2 bg-red-500 text-white px-5 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-red-600 transition"
          >
            <Plus size={16} />
            Add New Venue
          </button>
        </div>
      </div>

      {/* VENUE LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {venueList.map((venue) => (
          <div
            key={venue.id}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow hover:shadow-md transition"
          >
            <div className="relative h-52 w-full">
              <img
                src={venue.image}
                alt={venue.name}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "https://via.placeholder.com/400x300?text=No+Image";
                }}
              />

              <span className="absolute top-3 left-3 bg-white text-gray-800 text-xs font-medium rounded-full px-3 py-1">
                {venue.category}
              </span>

              {/* ACTION ICONS */}
              <div className="absolute top-3 right-3 flex gap-2">
                <button
                  onClick={() => navigate(`/venues/edit/${venue.id}`)}
                  className="bg-white rounded-full p-2 shadow hover:bg-gray-100 text-gray-700"
                >
                  <Edit size={15} />
                </button>
                <button
                  onClick={() => handleDelete(venue.id)}
                  className="bg-white rounded-full p-2 shadow hover:bg-gray-100 text-red-500"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-gray-800 truncate">
                {venue.name}
              </h3>
              <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
                <MapPin size={14} />
                {venue.address}
              </p>
              <div className="flex items-center justify-between mt-4">
                <span className="font-semibold text-gray-900">
                  {venue.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-between items-center text-sm text-gray-500 mt-6">
        <span>
          Showing {(page - 1) * 10 + 1} to{" "}
          {Math.min(page * 10, total)} out of {total} records
        </span>

        <div className="flex gap-2 items-center">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            className="h-8 w-8 border border-gray-200 rounded-full flex justify-center items-center text-gray-600"
          >
            &lt;
          </button>

          <button className="h-8 w-8 border border-gray-400 text-white bg-gray-800 rounded-full flex justify-center items-center">
            {page}
          </button>

          <button
            disabled={page * 10 >= total}
            onClick={() => setPage((p) => p + 1)}
            className="h-8 w-8 border border-gray-200 rounded-full flex justify-center items-center text-gray-600"
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
};

export default Venues;
