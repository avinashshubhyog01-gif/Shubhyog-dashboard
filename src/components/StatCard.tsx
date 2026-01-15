import React from "react";

interface Props {
  title: string;
  value: string;
  icon?: React.ElementType;
  lastUpdated: string;
}

const StatCard = ({ title, value, icon: Icon, lastUpdated }: Props) => {
  // ✅ FORMAT DATE HERE (ISO → DD-MM-YYYY)
  const formattedDate = new Date(lastUpdated)
    .toLocaleDateString("en-GB") // 07/01/2026
    .replaceAll("/", "-");       // 07-01-2026

  return (
    <div className="bg-white border border-gray-200/100 rounded-xl p-5 flex flex-col gap-3 hover:shadow-md transition">
      {/* TOP */}
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 bg-red-100 text-red-500 rounded-xl flex items-center justify-center">
          {Icon ? <Icon size={22} /> : <span>₹</span>}
        </div>

        <p className="text-sm text-gray-500 font-medium">
          {title}
        </p>
      </div>

      {/* VALUE */}
      <p className="text-2xl font-semibold text-gray-900">
        {value}
      </p>

      {/* LAST UPDATED */}
      <p className="text-xs text-gray-400">
        Last updated · {formattedDate}
      </p>
    </div>
  );
};

export default StatCard;
