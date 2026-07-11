import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Label,
} from "recharts";
import { format } from "date-fns";

// Helper to group and sum by month
const groupCreditsByMonth = (usage) => {
  const monthMap = {};

  usage.forEach((entry) => {
    const date = new Date(entry.createdAt);
    const month = format(date, "MMM"); // e.g., Jan, Feb
    monthMap[month] = (monthMap[month] || 0) + entry.creditsUsed;
  });

  const allMonths = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return allMonths.map((month) => ({
    month,
    credits: monthMap[month] || 0,
  }));
};

const CreditUsageChart = ({ usage }) => {
  const monthlyCredits = groupCreditsByMonth(usage);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-full h-[400px] flex flex-col">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Monthly Credit Usage
      </h2>
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={monthlyCredits}
            margin={{ top: 20, right: 30, left: 10, bottom: 40 }}
          >
            {/* Grid lines */}
            <CartesianGrid vertical={false} horizontal={true} stroke="#161617" />

            {/* X Axis with label */}
            <XAxis dataKey="month" stroke="#6B7280"></XAxis>

            {/* Y Axis with label */}
            <YAxis stroke="#000">
              <Label
                value="Credits Used"
                angle={-90}
                position="insideLeft"
                style={{ fill: "#4B5563", fontSize: 18 }}
              />
            </YAxis>

            {/* Tooltip */}
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                borderColor: "#e5e7eb",
              }}
              labelStyle={{
                color: "#374151",
                fontWeight: "500",
              }}
              itemStyle={{
                color: "#3B0A28",
              }}
            />

            {/* Line */}
            <Line
              type="monotone"
              dataKey="credits"
              stroke="#161617"
              strokeWidth={3}
              dot={{ r: 4, stroke: "#3B0A28", strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CreditUsageChart;
