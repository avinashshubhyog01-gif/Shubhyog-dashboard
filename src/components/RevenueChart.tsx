import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { fetchRevenueStats } from "../services/dashboardService";

type RevenueItem = {
  month: string;
  revenue: number;
};

const RevenueChart = () => {
  const [data, setData] = useState<RevenueItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const year = new Date().getFullYear();

    fetchRevenueStats(year)
      .then((res) => {
        console.log("Revenue API response:", res); // 🔥 DEBUG

        // ✅ CORRECT: backend returns { year, data: [...] }
        setData(res.data || []);
      })
      .catch((err) => {
        console.error("Revenue fetch error:", err);
        setData([]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="h-[260px] flex items-center justify-center text-sm text-gray-400">
        Loading revenue data...
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="h-[260px] flex items-center justify-center text-sm text-gray-400">
        No revenue data available
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-sm">Revenue Statistics</h3>
        <select className="border border-gray-200 text-xs rounded-md px-2 py-1">
          <option>This Year</option>
        </select>
      </div>

      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={18}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => `₹${Number(v) / 1000}k`}
            />

            <Tooltip
              formatter={(value) =>
                `₹${Number(value).toLocaleString()}`
              }
            />

            <Bar
              dataKey="revenue"
              fill="#ef4444"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;
