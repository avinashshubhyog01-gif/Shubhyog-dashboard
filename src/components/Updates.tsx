import { Calendar, CreditCard, MapPin } from "lucide-react";

const updates = [
  {
    icon: Calendar,
    title: "New booking confirmed",
    desc: "Royal Heritage Palace",
    time: "2 min ago",
  },
  {
    icon: CreditCard,
    title: "Payment received",
    desc: "₹45,000 credited",
    time: "10 min ago",
  },
  {
    icon: MapPin,
    title: "Venue added",
    desc: "Silver Leaf Banquet",
    time: "1 hour ago",
  },
];

const Updates = () => {
  return (
    <div className="bg-white border rounded-xl p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-sm text-gray-700">
          Recent Updates
        </h3>
        <button className="text-xs text-red-500 font-medium">
          View all
        </button>
      </div>

      <div className="space-y-4">
        {updates.map((item, i) => {
          const Icon = item.icon;

          return (
            <div
              key={i}
              className="flex items-start gap-3"
            >
              <div className="w-9 h-9 bg-red-100 text-red-500 rounded-lg flex items-center justify-center">
                <Icon size={18} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">
                  {item.title}
                </p>
                <p className="text-xs text-gray-500">
                  {item.desc}
                </p>
              </div>

              <span className="text-xs text-gray-400 whitespace-nowrap">
                {item.time}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Updates;
