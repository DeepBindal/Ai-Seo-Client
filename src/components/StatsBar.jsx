import React from "react";
import Time from "./Time";
import Words from "./Words";
import Credits from "./Credits";

const StatsBar = ({ stats, creditsLeft, scoreOptimised }) => {
  const metric = (Icon, value, label) => (
    <div className="flex items-center gap-3 flex-1 justify-center">
      <Icon className="w-6 h-6 text-gray-700" />
      <div className="flex flex-col items-center">
        <div className="text-2xl font-bold text-[#30303E]">{value}</div>
        <div className="text-md font-bold text-[#6E6E6E]">{label}</div>
      </div>
    </div>
  );

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl p-4 flex justify-between items-center gap-4 shadow-sm">
      {metric(Time, `${(stats.time/60).toPrecision(4)} Hrs`, "Time Saved")}
      {metric(Words, stats.words, "Words Generated")}
      
      {metric(Credits, creditsLeft, "Credits Left")}
    </div>
  );
};

export default StatsBar;
