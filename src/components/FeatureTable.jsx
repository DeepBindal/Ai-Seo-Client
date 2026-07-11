import React from "react";
import { FaCheck } from "react-icons/fa";

const features = [
  "AI-generated product descriptions, page titles, meta descriptions, URL handles",
  "AI-driven image alt text for all images (Product & non-Product), Multi-Language Support",
  "Custom formatting templates and instructions",
  "Custom Instructions (advanced usage), Bulk Generations",
  "Advanced analytics and realtime scoring",
  "AI-driven SEO URL handle generator",
  "CSV Export of Generated content",
  "Email Support",
  "Credit rollover (unused carry-over), Internal Linking Recommendations",
  "SEO Health Audit Dashboard",
  "24x7 Chat support",
  "Standard Voice Call support",
  "Priority Voice Call support",
];

const plans = ["Free", "Bronze", "Silver", "Gold", "Platinum", "Diamond"];

const included = [
  [1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1],
  [0, 0, 1, 1, 1, 1],
  [0, 0, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1],
  [0, 0, 0, 1, 1, 1],
  [0, 0, 0, 0, 0, 1],
];

const FeatureTable = () => {
  return (
    <div className=" text-white py-10 px-4 overflow-x-auto">
      <table className="min-w-[800px] w-full border-collapse rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-gray-300 text-black text-left">
            <th className="py-3 px-4 text-sm font-semibold">Features</th>
            {plans.map((plan, idx) => (
              <th key={idx} className="py-3 px-4 text-sm font-semibold text-center">
                {plan}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map((feature, i) => (
            <tr
              key={i}
              className={i % 2 === 0 ? "bg-white text-gray-900" : "bg-gray-100 text-gray-900"}
            >
              <td className="py-3 px-4 text-sm">{feature}</td>
              {included[i].map((value, j) => (
                <td key={j} className="text-center">
                  {value ? <FaCheck className="inline " /> : ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FeatureTable;
