import { Link } from "react-router-dom";
import clsx from "clsx";

export default function OrderTable({ orders }) {
  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case "success":
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="mt-6">
      <div className="bg-white shadow-md rounded-xl p-8">
        {" "}
        {/* Increased from p-6 to p-8 */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-600 uppercase bg-gray-100">
              <tr>
                <th className="px-6 py-4">Order No</th>
                <th className="px-6 py-4">Created At</th>
                <th className="px-6 py-4">Credits Used</th>{" "}
                {/* px-6, py-4 for more space */}
                <th className="px-6 py-4">Products</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Order Status</th>
                <th className="px-6 py-4">Manage</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, i) => (
                <tr
                  key={i}
                  className="hover:bg-gray-100 bg-white transition duration-150 "
                >
                  <td className="px-6 py-4 text-gray-700">{i + 1}</td>
                  <td className="px-6 py-4 text-gray-700">
                    {new Date(order.createdAt).toLocaleString("en-GB", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false, // use true for 12-hour format with AM/PM
                    })}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {order.creditsUsed}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {order.items.length}
                  </td>
                  <td className="px-6 py-4 text-gray-700">{order.orderType}</td>
                  <td className="px-6 py-4">
                    <span
                      className={clsx(
                        "text-xs font-semibold px-3 py-1 rounded-full inline-block",
                        getStatusClass(order.status)
                      )}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      to={`/orders/${order._id}`}
                      className="bg-gray-800 text-white text-xs px-5 py-2 rounded hover:bg-gray-700 transition duration-150"
                    >
                      Check
                    </Link>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-10 text-gray-500 text-sm"
                  >
                    No orders available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
