import { useNavigate } from "react-router-dom";
const venues = [
  {
    name: "The Royal Heritage Palace",
    price: "Rs. 4,00,000/-",
  },
  {
    name: "Ranchi Haveli Banquet",
    price: "Rs. 2,00,000/-",
  },
];

const AllVenues = () => {
    const navigate = useNavigate();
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
        {venues.map((v) => (
          <div key={v.name}>
            <p className="text-sm font-medium">{v.name}</p>
            <p className="text-xs text-gray-500">{v.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllVenues;
