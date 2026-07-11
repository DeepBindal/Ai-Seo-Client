import React from "react";
import {
  CheckCircle,
  XCircle,
  RefreshCcw,
  Calendar,
  BadgeDollarSign,
  Activity,
} from "lucide-react";

const formatDate = (isoDate) => {
  const options = { year: "numeric", month: "short", day: "numeric" };
  return new Date(isoDate).toLocaleDateString(undefined, options);
};

const SubscriptionInfo = ({ subscription }) => {
  if (!subscription) return null;

  const statusColor =
    subscription.status === "active"
      ? "bg-green-100 text-green-800"
      : subscription.status === "cancelled"
      ? "bg-yellow-100 text-yellow-800"
      : "bg-red-100 text-red-800";

  const iconColor =
    subscription.subscribed && subscription.status === "active"
      ? "text-green-600"
      : "text-red-600";

  return (
    <div className="w-full  mx-auto bg-white shadow-md rounded-xl px-8 py-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6 tracking-wide">
        Subscription Overview
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-gray-700">
        {/* Subscribed */}
        <div className="flex items-center gap-4">
          <div
            className={`p-2 rounded-full bg-gray-100 flex items-center justify-center ${iconColor}`}
            aria-label="Subscription status icon"
          >
            {subscription.subscribed ? (
              <CheckCircle size={24} />
            ) : (
              <XCircle size={24} />
            )}
          </div>
          <div>
            <div className="text-xs uppercase text-gray-400 tracking-wider">
              Subscribed
            </div>
            <div className={`text-lg font-semibold ${iconColor}`}>
              {subscription.subscribed ? "Yes" : "No"}
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center gap-4">
          <div className="p-2 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
            <Activity size={24} />
          </div>
          <div>
            <div className="text-xs uppercase text-gray-400 tracking-wider">
              Status
            </div>
            <div
              className={`inline-block mt-1 text-sm font-medium px-3 py-1 rounded-full ${statusColor} capitalize`}
            >
              {subscription.status}
            </div>
          </div>
        </div>

        {/* Plan */}
        <div className="flex items-center gap-4">
          <div className="p-2 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
            <BadgeDollarSign size={24} />
          </div>
          <div>
            <div className="text-xs uppercase text-gray-400 tracking-wider">
              Plan
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {subscription.plan?.name || "-"}
            </div>
          </div>
        </div>

        {/* Cycle */}
        <div className="flex items-center gap-4">
          <div className="p-2 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
            <RefreshCcw size={24} />
          </div>
          <div>
            <div className="text-xs uppercase text-gray-400 tracking-wider">
              Cycle
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {subscription.plan?.isAnnual ? "Annual" : "Monthly"}
            </div>
          </div>
        </div>

        {/* Next Billing */}
        <div className="flex items-center gap-4">
          <div className="p-2 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
            <Calendar size={24} />
          </div>
          <div>
            <div className="text-xs uppercase text-gray-400 tracking-wider">
              Next Billing
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {formatDate(subscription.nextBillingDate)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionInfo;
