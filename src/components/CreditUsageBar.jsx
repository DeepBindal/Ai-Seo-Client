import React from "react";
import { Link } from "react-router-dom";

const getGradient = (percentage) => {
  if (percentage < 50) return "bg-gradient-to-r from-yellow-400 to-orange-400";
  if (percentage < 90) return "bg-gradient-to-r from-yellow-400 to-red-500";
  return "bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600";
};

const getButtonProps = (percentage) => {
  if (percentage >= 100) {
    return { text: "Out of Credits", className: "bg-red-700 text-white" };
  }
  if (percentage >= 90) {
    return { text: "Upgrade Plan", className: "bg-red-600 text-white" };
  }
  if (percentage >= 50) {
    return { text: "Buy Credits", className: "bg-black text-white" };
  }
  return { text: "View Plan", className: "bg-gray-200 text-black" };
};

const CreditUsageBar = ({ used, total }) => {
  const rawPercentage = (used / total) * 100;
  const percentage = Math.min(rawPercentage, 100);
  const progressStyle = getGradient(percentage);
  const { text, className } = getButtonProps(rawPercentage);

  return (
    <div className="bg-white rounded-xl p-6 shadow flex items-center justify-between w-full">
      <span className="text-black font-medium mr-4 w-24">Credits Used</span>
      <div className="flex-1 mx-6">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`${progressStyle} h-2 rounded-full transition-all duration-300`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
      <span className="text-sm font-semibold text-gray-700 w-24 text-center">
        {used}/{total}
      </span>
      <Link
        to="/payments"
        className={`ml-6 text-sm font-semibold px-4 py-2 rounded ${className}`}
      >
        {text}
      </Link>
    </div>
  );
};

export default CreditUsageBar;
