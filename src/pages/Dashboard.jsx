import React, { useEffect, useState } from "react";
import { fetchInfo, fetchLimitedOrders, fetchSubInfo } from "../api";
import { Loader } from "lucide-react";
import CreditUsageBar from "../components/CreditUsageBar";
import CreditUsageChart from "../components/CreditUsageChart";
import SeoScoreCard from "../components/SeoScoreCard";
import { useSelector } from "react-redux";
import OrderTable from "../components/OrderTable";
import { Link } from "react-router-dom";
import StatsBar from "../components/StatsBar";
import SubscriptionInfo from "../components/SubscriptionInfo";

const Dashboard = () => {
  const shop = useSelector((state) => state.auth.shop);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState();
  const [subscriptionInfo, setSubscriptionInfo] = useState();

  const fetchData = async () => {
    try {
      setLoading(true);
      const subRes = await fetchSubInfo();
      const res = await fetchInfo();
      const orderRes = await fetchLimitedOrders(shop);
      console.log(subRes.data);
      setSubscriptionInfo(subRes.data)
      setInfo(res.data.info);
      setOrders(orderRes.data.orders); // ✅ Store limited orders in state
      setLoading(false);
    } catch (error) {
      console.log("Error fetching data", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading || !info || !subscriptionInfo)
    return (
      <div className="flex h-screen justify-center items-center">
        <Loader size={48} className="animate-spin text-gray-600" />
      </div>
    );

  const totalCredits = info.creditsInfo.totalCredits + info.creditsInfo.extraCredits;
  const remainingCredits = info.creditsInfo.remainingCredits;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-[#30303E] font-bold text-[24px]">Dashboard</h1>

      <div className="flex flex-col gap-4 w-full">
        <SubscriptionInfo subscription={subscriptionInfo}/>
        <StatsBar stats={info.stats} creditsLeft={remainingCredits} />
        <CreditUsageBar
          used={totalCredits - remainingCredits}
          total={totalCredits}
        />
      </div>

      <div className="grid grid-cols-3 gap-6 ">
        <div className="col-span-1">
          <SeoScoreCard score={50} />
        </div>
        <div className="col-span-2">
          <CreditUsageChart usage={info.usage} />
        </div>
      </div>

      <OrderTable orders={orders} />
      <div className="flex justify-center">
        <Link
          to="/orders"
          className="text-sm font-medium px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 text-gray-700 transition duration-200"
        >
          View More
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
