import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchVenues } from "../services/venueService";

/* ---------------- TYPES ---------------- */
type VenueUI = {
  _id: string;
  name: string;
  price: number;
};

const AllVenues = () => {
  const navigate = useNavigate();
  const [venues, setVenues] = useState<VenueUI[]>([]);

  /* ---------------- LOAD VENUES ---------------- */
  useEffect(() => {
    const loadVenues = async () => {
      try {
        // Fetch first 5 venues for dashboard widget
        const res = await fetchVenues({ page: 1, limit: 5 });
        setVenues(res.data);
      } catch (error: any) {
        console.error("Failed to fetch venues:", error.message);
      }
    };

    loadVenues();
  }, []);

  return (
    <div className="bg-white p-">
      <div className="flex justify-between mb-3">
        <h3 className="text-sm font-semibold">All Venues</h3>
        <button
          className="inline-flex items-center px-3 py-1.5 bg-red-600 text-white text-sm rounded-md hover:bg-indigo-700"
          onClick={() => navigate("/venues")}
        >
          See All
        </button>
      </div>

      <div className="space-y-4">
        {venues.length === 0 ? (
          <p className="text-xs text-gray-400">No venues found</p>
        ) : (
          venues.map((v) => (
            <div key={v._id}>
              <p className="text-sm font-medium">{v.name}</p>
              <p className="text-xs text-gray-500">
                ₹{v.price.toLocaleString("en-IN")}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AllVenues;
