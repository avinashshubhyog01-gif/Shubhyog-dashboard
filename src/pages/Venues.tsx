import { useState } from "react";
import { Calendar, Filter, Plus, Edit, Trash2, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const initialVenues = [
  {
    id: 1,
    name: "NJJ Marriage Garden",
    category: "Theme Party",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    address: "Someshwari Nagar, Bajra",
    price: "₹1,00,000",
  },
  {
    id: 2,
    name: "Royal Heritage Palace",
    category: "Destination Wedding",
    image: "https://images.unsplash.com/photo-1530133532239-eda6f53fcf0f",
    address: "Boring Road, Patna",
    price: "₹4,00,000",
  },
];

const Venues = () => {
  const navigate = useNavigate();
  const [venueList, setVenueList] = useState(initialVenues);

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this venue?")) {
      // DEMO MODE: Backend API call commented out
      // In production, send delete request to API
      setVenueList((prev) => prev.filter((venue) => venue.id !== id));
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
                className="w-full h-full object-cover"
                alt={venue.name}
              />

              <span className="absolute top-3 left-3 bg-white text-gray-800 text-xs font-medium rounded-full px-3 py-1">
                {venue.category}
              </span>

              {/* Action Icons */}
              <div className="absolute top-3 right-3 flex gap-2">
                <button 
                  onClick={() => navigate(`/venues/edit/${venue.id}`)}
                  className="bg-white rounded-full p-2 shadow hover:bg-gray-100 text-gray-700 cursor-pointer"
                >
                  <Edit size={15} />
                </button>
                <button 
                  onClick={() => handleDelete(venue.id)}
                  className="bg-white rounded-full p-2 shadow hover:bg-gray-100 text-red-500 cursor-pointer"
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
      <div className="flex justify-between items-center text-sm text-gray-500 mt-6">
        <span>Showing 1 to 10 out of 50 records</span>

        <div className="flex gap-2 items-center">
          <button className="h-8 w-8 border border-gray-200 rounded-full flex justify-center items-center text-gray-600">
            &lt;
          </button>
          <button className="h-8 w-8 border border-gray-400 text-white bg-gray-800 rounded-full flex justify-center items-center">
            1
          </button>
          <button className="h-8 w-8 border border-gray-200 rounded-full flex justify-center items-center">
            2
          </button>
          <button className="h-8 w-8 border border-gray-200 rounded-full flex justify-center items-center">
            3
          </button>
          <button className="h-8 w-8 border border-gray-200 rounded-full flex justify-center items-center text-gray-600">
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
};

export default Venues;