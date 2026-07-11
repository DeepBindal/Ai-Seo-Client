import React from "react";
import GaugeChart from "react-gauge-chart";
import dayjs from "dayjs";

const SeoScoreCard = ({ score = 50, lastScanTime = new Date() }) => {
  const percentage = score / 100;

  return (
    <div className="bg-white rounded-xl h-[400px] shadow-md p-6 w-full max-w-md mx-auto ">
      <h2 className="text-center text-lg font-semibold mb-6">
        SEO Score of your website
      </h2>

      <div className="w-full flex justify-center mb-2">
        <GaugeChart
          id="seo-score-gauge"
          nrOfLevels={30}
          arcsLength={[0.6, 0.25, 0.15]}
          colors={["#e74c3c", "#f39c12", "#2ecc71"]}
          percent={percentage}
          arcPadding={0.01}
          arcWidth={0.1}
          needleColor="#f39c12"
          needleBaseColor="#f39c12"
          needleHeightRatio={0.5} // Reduced needle height
          hideText={true}
        />
      </div>

      <div className="text-center">
        <p className="text-3xl font-bold text-[#f39c12]">{score}</p>
        <p className="text-sm font-medium text-gray-700 mt-2">
          Current SEO Score
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Last scan time: {dayjs(lastScanTime).format("MMM DD YYYY, h:mm a")}
        </p>
      </div>
    </div>
  );
};

export default SeoScoreCard;
