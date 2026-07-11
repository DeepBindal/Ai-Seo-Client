import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { fetchOrders } from "../api";
import OrderTable from "../components/OrderTable";
import { Loader } from "lucide-react";

const Order = () => {
  const shop = useSelector((state) => state.auth.shop);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const fetchData = async () => {
    setLoading(true);
    const res = await fetchOrders(shop);
    setOrders(res.data.orders);
    setLoading(false);
  };
  useEffect(() => {
    fetchData();
  }, []);

  if (loading)
    return (
      <div className="flex h-screen justify-center items-center">
        <Loader size={48} className="animate-spin text-gray-600" />
      </div>
    );

  return (
    <div className="flex flex-col w-full p-10">
      <h1 className="text-[#30303E] font-bold mb-2 text-[24px]">Order History</h1>
      <div className="flex justify-between items-center bg-white  p-4 rounded">
        <h2 className="text-lg font-semibold ">
          Total Orders {orders.length}
        </h2>
        <button onClick={fetchData} className="text-sm px-3 py-1 rounded bg-gray-100 hover:bg-gray-200">
          Refresh
        </button>
      </div>
      <OrderTable orders={orders} />
    </div>
  );
};

export default Order;
