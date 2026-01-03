import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";

const data = [
  { month: "Jan", revenue: 150000 },
  { month: "Feb", revenue: 220000 },
  { month: "Mar", revenue: 390000 },
  { month: "Apr", revenue: 80000 },
  { month: "May", revenue: 160000 },
  { month: "Jun", revenue: 340000 },
  { month: "Jul", revenue: 320000 },
  { month: "Aug", revenue: 210000 },
  { month: "Sep", revenue: 120000 },
  { month: "Oct", revenue: 300000 },
  { month: "Nov", revenue: 280000 },
  { month: "Dec", revenue: 328000 },
];

const RevenueChart = () => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-sm">Revenue Statistics</h3>

        <select className="border border-gray-200  text-xs rounded-md px-2 py-1">
          <option>This Month</option>
        </select>
      </div>

      {/* Chart */}
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            barSize={18}
            margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
          >
            {/* Grid */}
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#eee"
            />

            {/* Axis */}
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
              tickFormatter={(v) => `₹${v / 1000}k`}
            />

            {/* Tooltip */}
            <Tooltip
              cursor={{ fill: "transparent" }}
              formatter={(value) =>
                typeof value === "number"
                  ? `₹${value.toLocaleString()}`
                  : value
              }
            />

            {/* Bars */}
            <Bar
              dataKey="revenue"
              fill="#ef4444"
              radius={[8, 8, 0, 0]}
            >
              {/* Highlight value on Oct */}
              <LabelList
  content={({ value, index }) => {
    if (
      typeof value === "number" &&
      index !== undefined &&
      data[index]?.month === "Oct"
    ) {
      return (
        <text
          x={0}
          y={0}
          dy={-6}
          fill="#111"
          fontSize={11}
          textAnchor="middle"
        >
          ₹{value.toLocaleString()}
        </text>
      );
    }
    return null;
  }}
/>

            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;