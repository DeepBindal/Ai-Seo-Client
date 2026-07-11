import React, { useEffect, useState } from "react";
import PaymentCard from "../components/PaymentCard";
import {
  FaBoxOpen,
  FaClock,
  FaGlobe,
  FaHeadset,
  FaImage,
  FaMagic,
} from "react-icons/fa";
import { Divider } from "../components/Divider";
import FeatureTable from "../components/FeatureTable";
import { createBilling, extraCreditsBuy, fetchPlans, fetchSubInfo } from "../api";
import { Loader } from "lucide-react";
import SubscriptionInfo from "../components/SubscriptionInfo";

function Feature({ icon, label }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-blue-600">{icon}</span>
      <span>{label}</span>
    </div>
  );
}

const Payments = () => {
  const [plans, setPlans] = useState([]);
  const [credits, setCredits] = useState();
  const [loading, setLoading] = useState(false);
  const [isYearly, setIsYearly] = useState(false);
  const [subscriptionInfo, setSubscriptionInfo] = useState();
  
  const fetchData = async () => {
    setLoading(true);
    const subRes = await fetchSubInfo();
    const res = await fetchPlans();
    setSubscriptionInfo(subRes.data)
    setPlans(res.data.plans);
    setLoading(false);
  };
  useEffect(() => {
    fetchData();
  }, []);

  if (loading || !subscriptionInfo)
    return (
      <div className="flex h-screen justify-center items-center">
        <Loader size={48} className="animate-spin text-gray-600" />
      </div>
    );

  const handlePayments = async (id) => {
    try {
      const data = {
        planId: id,
        isAnnual: isYearly,
      };
      const res = await createBilling(data);

      if (res.data.url) {
        window.location.href = res.data.url;
      }
    } catch (error) {}
  };

  const handleCreditsBuy = async () => {
    try {
      const res = await extraCreditsBuy({credits});
      if (res.data.billingUrl) {
        window.location.href = res.data.billingUrl;
      }
    } catch (error) {
      console.log(error, "Internal server error");
    }
  };
  return (
    <div className="p-12 mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text=[#30303E] text-[24px] font-bold">Pricing Plans</h1>
        <div className="flex items-center gap-4">
          <span
            className={!isYearly ? "font-bold text-gray-900" : "text-gray-500"}
          >
            Monthly
          </span>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              value=""
              className="sr-only peer"
              checked={isYearly}
              onChange={() => setIsYearly(!isYearly)}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer dark:bg-gray-700 peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
          </label>

          <span
            className={isYearly ? "font-bold text-gray-900" : "text-gray-500"}
          >
            Yearly
          </span>
        </div>
      </div>
      <div className="my-4">
        <SubscriptionInfo subscription={subscriptionInfo}/>
      </div>
      <div className="bg-white shadow-md rounded-lg flex flex-col items-center justify-center mb-4 py-5 px-6 gap-5">
        <div className="flex items-center justify-between w-full ">
          <button className="bg-[#EBEBEB] text-black font-semibold px-4 py-2 rounded-md mb-2">
            Buy Extra Credits
          </button>
          <div className="flex flex-col justify-start gap-4">
            <div className="flex items-center justify-between gap-5">
              <h2 className="text-4xl font-bold text-blue-900">
                $10
                <span className="text-sm text-black ml-1">/ 1000 Credits</span>
              </h2>

              <input
                type="text"
                value={credits}
                onChange={(e) => setCredits(e.target.value)}
                placeholder="Enter Credits"
                className="w-32 text-center border border-gray-300 rounded-md px-2 py-2 text-md bg-[#ECF4FE] placeholder:text-center focus:outline-none focus:ring-2 focus:ring-blue-300"
              />

              <p className="text-md font-semibold text-gray-500 mt-1">{credits * 0.01 || 0} $</p>

              <button
                onClick={handleCreditsBuy}
                className="bg-black text-white text-lg font-semibold rounded-md px-8 py-2 mt-2 hover:bg-gray-800 transition-all duration-200"
              >
                Buy
              </button>
            </div>

            <div className="flex items-center gap-5">
              <button
                className="border px-4 py-2 rounded-lg bg-[#ECF4FE] border-[#D3D3D3] hover:bg-blue-100 transition-all"
                onClick={() => setCredits(1000)}
              >
                1000
              </button>
              <button
                className="border px-4 py-2 rounded-lg bg-[#ECF4FE] border-[#D3D3D3] hover:bg-blue-100 transition-all"
                onClick={() => setCredits(5000)}
              >
                5000
              </button>
              <button
                className="border px-4 py-2 rounded-lg bg-[#ECF4FE] border-[#D3D3D3] hover:bg-blue-100 transition-all"
                onClick={() => setCredits(10000)}
              >
                10000
              </button>
            </div>
          </div>
        </div>
        <Divider />
        <div className="text-center min-w-[200px]">
          <p className="text-gray-600">
            Get credits as per your usage. Purchase credits one time and use
            them whenever you need to generate AI-powered product content.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-6  text-sm text-gray-800">
          <Feature
            icon={<FaBoxOpen />}
            label="Bulk Generation (100,000+ Products)"
          />
          <Feature icon={<FaGlobe />} label="Multi-Language Support" />
          <Feature
            icon={<FaMagic />}
            label="Automatic Content on Product Import"
          />
          <Feature icon={<FaImage />} label="AI Image Alt Text Generation" />
          <Feature icon={<FaClock />} label="Save hours of manual work" />
          <Feature icon={<FaHeadset />} label="Priority Support" />
        </div>
      </div>
      <div className="grid grid-cols-3 place-items-center gap-10">
        {plans.length > 0 &&
          plans.map((plan) => (
            <PaymentCard
              planName={plan.planName}
              handlePayments={handlePayments}
              id={plan._id}
              price={isYearly ? plan.annualPrice : plan.monthlyPrice}
              credits={plan.credits}
              isYearly={isYearly}
            />
          ))}
      </div>
      <FeatureTable />
    </div>
  );
};

export default Payments;
