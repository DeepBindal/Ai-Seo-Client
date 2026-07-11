import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  fetchSingleOrder,
  saveDescription,
  saveMetaDescription,
  saveUrl,
} from "../api";
import { Download, Loader } from "lucide-react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

const OrderDetails = () => {
  const shop = useSelector((state) => state.auth.shop);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  const fetchData = async () => {
    setLoading(true);
    const res = await fetchSingleOrder(id);
    setOrder(res.data.order);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading || !order || !order.items)
    return (
      <div className="flex h-screen justify-center items-center">
        <Loader size={48} className="animate-spin text-gray-600" />
      </div>
    );

  const Styles = [
    { status: "pending", style: "bg-blue-100 text-blue-800" },
    { status: "completed", style: "bg-green-100 text-green-800" },
    { status: "failed", style: "bg-red-100 text-red-800" },
    { status: "in-progress", style: "bg-yellow-100 text-yellow-800" },
  ];

  const itemStatusStyles = {
    pending: "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
    failed: "bg-red-100 text-red-800",
    "in-progress": "bg-yellow-100 text-yellow-800",
  };

  const statusStyle =
    Styles.find((i) => i.status === order.status)?.style || "bg-white";

  const saveToStore = async (type, shopifyProductId, text) => {
    const data = { shop, shopifyProductId, text };
    console.log(data);
    try {
      switch (type) {
        case "description":
          await saveDescription(data);
          toast.success("Description saved successfully!");
          break;
        case "meta-desc":
          await saveMetaDescription(data);
          toast.success("Meta description saved successfully!");
          break;
        case "url":
          await saveUrl(data);
          toast.success("URL saved successfully!");
          break;
        default:
          toast.warn(`Save type '${type}' not implemented yet.`);
          break;
      }
    } catch (error) {
      console.error(`Failed to save ${type}:`, error);
      toast.error(`Failed to save ${type}. Please try again.`);
    }
  };

  const downloadCSV = (items, orderType) => {
    const headers = ["Product Title", "Status", "Generated Text"];
    const rows = items.map((item) => {
      let text = "";

      if (orderType === "bulk-alt") {
        return item.product.images.map((image) => [
          item.product.productTitle,
          item.status,
          image.generatedText || "N/A",
        ]);
      } else {
        text = item.generatedText || "N/A";
        return [[item.product.productTitle, item.status, text]];
      }
    });

    // Flatten rows in case of bulk-alt
    const flatRows = rows.flat();

    const csvContent = [
      headers.join(","),
      ...flatRows.map((row) => row.map((field) => `"${field}"`).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `order-${Date.now()}.csv`);
    link.click();
  };

  return (
    <div className="flex flex-col p-10 bg-gray-50 min-h-screen">
      <h1 className="font-bold text-[#30303E] text-3xl mb-6">Order Details</h1>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
          {/* Order ID and Status in one line */}
          <div className="flex items-center gap-3 text-lg font-medium text-[#30303E]">
            <span className="font-semibold">Order ID:</span> {order._id}
            <span
              className={`py-1.5 px-3 rounded-xl text-sm font-semibold ${statusStyle}`}
            >
              {order.status}
            </span>
          </div>

          {/* Refresh Button */}
          <div className="mt-2 sm:mt-0 flex gap-2 flex-wrap">
            <button
              onClick={fetchData}
              className="text-sm px-3 py-2 rounded bg-gray-100 hover:bg-gray-200"
            >
              Refresh Status
            </button>
            <button
              onClick={() => downloadCSV(order.items, order.orderType)}
              className="text-sm px-3 py-2 rounded bg-gray-100 hover:bg-gray-200"
            >
              Download as CSV
            </button>
            {order.orderType !== 'bulk-alt' && <button
              onClick={async () => {
                for (const item of order.items) {
                  if (item.status === "completed") {
                    await saveToStore(
                      order.orderType,
                      item.product.shopifyProductId,
                      item.generatedText
                    );
                  }
                }
              }}
              className="text-sm px-3 py-2 rounded flex gap-2 items-center bg-black text-white hover:bg-gray-800"
            >
              Save All to Store <Download size={16}/>
            </button>}
          </div>
        </div>

        <p className="text-md text-[#505050] mb-4">
          <span className="font-semibold">Order Type:</span> {order.orderType}{" "}
          generation
        </p>

        <div className="flex flex-col gap-6 mt-6">
          {order?.items?.map((item, index) => {
            const itemStyle =
              itemStatusStyles[item.status] || "bg-gray-100 text-gray-800";

            return (
              <div
                key={index}
                className="flex flex-col gap-4 bg-gray-100 border border-gray-200 p-6 rounded-2xl shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <div className="flex gap-4 items-center">
                    <img
                      src={item.product?.images[0]?.imageUrl}
                      alt="Product"
                      className="h-12 w-12 rounded-md object-cover border"
                    />
                    <p className="font-semibold text-[#30303E] text-base">
                      {item.product.productTitle}
                    </p>
                    <span
                      className={`py-2 px-4 rounded-xl text-sm font-semibold ${itemStyle}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      saveToStore(
                        order.orderType,
                        item.product.shopifyProductId,
                        item.generatedText
                      )
                    }
                    className="bg-black hover:bg-gray-800 transition text-white px-5 py-2 rounded-xl text-sm font-medium"
                  >
                    Save to Store
                  </button>
                </div>

                {item.status === "completed" && order.orderType === "url" && (
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Generated Text:</span>{" "}
                    {item.generatedText || "N/A"}
                  </p>
                )}
                {item.status === "completed" && order.orderType === "title" && (
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Generated Text:</span>{" "}
                    {item.generatedText || "N/A"}
                  </p>
                )}
                {item.status === "completed" && order.orderType === "description" && (
  <div className="text-sm text-gray-700">
    <span className="font-semibold">Generated Description:</span>
    <ul className="list-disc ml-5 mt-1">
      {item.generatedText
        ? item.generatedText
            .split(/\n|•|- /)
            .filter(line => line.trim() !== "")
            .map((line, idx) => <li key={idx}>{line.trim()}</li>)
        : <li>N/A</li>}
    </ul>
  </div>
)}

                {item.status === "completed" &&
                  order.orderType === "single-alt" && (
                    <div
                      key={item.image.imageUrl || index}
                      className="flex items-center space-x-4 p-3 border bg-white border-gray-200 rounded-lg shadow-sm mb-3"
                    >
                      <img
                        src={item.image.imageUrl}
                        alt="Product"
                        className="h-16 w-16 rounded object-cover border"
                      />
                      <div className="text-sm text-gray-700">
                        <p className="font-semibold mb-1">
                          Generated Alt Text:
                        </p>
                        <p>{item.generatedText || "N/A"}</p>
                      </div>
                    </div>
                  )}
                {item.status === "completed" &&
                  order.orderType === "meta-desc" && (
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">
                        Generated Meta Description:
                      </span>{" "}
                      {item.generatedText || "N/A"}
                    </p>
                  )}
                {item.status === "completed" &&
                  order.orderType === "bulk-alt" &&
                  item.product.images.map((image, index) => (
                    <div
                      key={image.imageUrl || index}
                      className="flex items-center space-x-4 p-3 border bg-white border-gray-200 rounded-lg shadow-sm mb-3"
                    >
                      <img
                        src={image.imageUrl}
                        alt="Product"
                        className="h-16 w-16 rounded object-cover border"
                      />
                      <div className="text-sm text-gray-700">
                        <p className="font-semibold mb-1">
                          Generated Alt Text:
                        </p>
                        <p>{image.generatedText || "N/A"}</p>
                      </div>
                    </div>
                  ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
