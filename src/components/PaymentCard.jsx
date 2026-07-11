import React from "react";
import { Divider } from "./Divider";

const PaymentCard = ({ planName, price, credits, handlePayments, id, isYearly }) => {
  let creditPerDollar;
  if (isYearly) {
    creditPerDollar = Math.floor((credits * 12) / price);
  } else {
    creditPerDollar = Math.floor(credits / price);
  }

  const styles = [
    {
      planName: "Silver",
      style: "bg-gradient-to-b from-[#C4C4C4] to-[#5E5E5E]",
      icon: "silver.png",
    },
    {
      planName: "Bronze",
      style: "bg-gradient-to-b from-[#FE871D] to-[#985111]",
      icon: "bronze.png",
    },
    {
      planName: "Gold",
      style: "bg-gradient-to-b from-[#96DB01] to-[#9AFF00]",
      icon: "gold.png",
    },
    {
      planName: "Platinum",
      style: "bg-gradient-to-b from-[#FFFFFF] to-[#C5C2C2]",
      icon: "platinum.png",
    },
    {
      planName: "Diamond",
      style: "bg-gradient-to-b from-[#EBEBEB] to-[#858585]",
      icon: "diamond.png",
    },
  ];

  const selectedPlan = styles.find((plan) => plan.planName === planName);
  const style = selectedPlan?.style || "bg-[#EBEBEB]";
  const icon = selectedPlan?.icon || "free.png";

  return (
    <div className="w-[364px] bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-between gap-6 transition-transform hover:-translate-y-1 hover:shadow-xl duration-300">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className={`text-black px-4 py-1 rounded-md font-medium text-sm ${style}`}>
          {planName}
        </span>
        <img src={`/${icon}`} alt="plan-badge" className="w-8 h-8 object-contain" />
      </div>

      <Divider />

      {/* Price Section */}
      <div className="text-start space-y-1">
        <p className="text-5xl font-bold text-[#000B33]">${price}</p>
        <p className="text-base font-semibold text-gray-700">
          {credits} Credits / month
        </p>
      </div>

      <Divider />

      {/* CTA and Footer */}
      <div className="flex flex-col gap-3">
        <button
          onClick={() => handlePayments(id)}
          className="w-full bg-black text-white py-3 rounded-lg font-semibold text-sm hover:bg-gray-800 transition-colors"
        >
          TRY {planName.toUpperCase()} PLAN
        </button>
        <p className="text-center text-sm font-medium text-gray-600">
          {planName !== "Free" ? `${creditPerDollar} credits per $` : "Free Credits"}
        </p>
      </div>
    </div>
  );
};

export default PaymentCard;
