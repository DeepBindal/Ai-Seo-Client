import React, { useEffect, useState } from "react";
import { createAutoPilot, fetchAutoPilot } from "../api";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import Checkbox from "../components/Checkbox";

const Autopilot = () => {
  const [settings, setSettings] = useState(null);
  const [isImage, setIsImage] = useState(false);
  const [isDesc, setIsDesc] = useState(false);
  const [isUrl, setIsUrl] = useState(false);
  const [isMeta, setIsMeta] = useState(false);
  const [frequency, setFrequency] = useState("Weekly");

  const shop = useSelector((state) => state.auth.shop);

  const fetchData = async () => {
    try {
      const res = await fetchAutoPilot(shop);
      setSettings(res.data);
      toast.success("Settings Fetched");
    } catch (error) {
      console.error("Server error", error);
      toast.error("Internal server error");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (settings && settings.enabled) {
      setIsImage(settings.enabled.image || false);
      setIsDesc(settings.enabled.desc || false);
      setIsUrl(settings.enabled.url || false);
      setIsMeta(settings.enabled.metaDesc || false);
      setFrequency(settings.frequency || "Weekly");
    }
  }, [settings]);

  const handleSubmit = async () => {
    const data = {
      enabled: {
        image: isImage,
        url: isUrl,
        metaDesc: isMeta,
        desc: isDesc,
      },
      frequency,
    };
    try {
      const res = await createAutoPilot(data);
      console.log(res.data);
      toast.success("AutoPilot configured!");
    } catch (error) {
      console.error("Server error", error);
      toast.error("Internal server error");
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 font-sans">
      {/* For existing products */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-5">
        <h2 className="text-base font-semibold text-gray-800">
          For existing products
        </h2>
        <p className="text-sm text-gray-600">
          Turning on <strong>ALL</strong> of the following AutoPilot Switches
          will enable your store for SEO success.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-4 bg-white rounded-xl shadow-md">
          {[
            { label: "Image Alt Text", state: isImage, setter: setIsImage },
            {
              label: "Description Optimization",
              state: isDesc,
              setter: setIsDesc,
            },
            {
              label: "Meta Data Optimization",
              state: isMeta,
              setter: setIsMeta,
            },
            { label: "URL Optimization", state: isUrl, setter: setIsUrl },
          ].map(({ label, state, setter }) => (
            <div
              key={label}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow"
            >
              <span className="text-sm font-medium text-gray-800">{label}</span>
              <label class="relative inline-flex cursor-pointer items-center">
                <input
                  type="checkbox"
                  checked={state}
                  onChange={() => setter(!state)}
                  className="peer sr-only"
                />
                <Checkbox />
              </label>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-600">
              Schedule frequency
            </label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="border border-gray-300 rounded-md p-1 text-sm"
            >
              <option>Hourly</option>
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>

          <button
            onClick={handleSubmit}
            className="ml-auto bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-1.5 rounded-md text-sm"
          >
            Schedule
          </button>
        </div>
      </div>

      {/* For new product */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-5">
        <div className="flex justify-between items-center">
          <h2 className="text-base font-semibold text-gray-800">
            For new product
          </h2>
          <div className="flex items-center gap-2">
            <button className="text-sm border border-gray-300 rounded-md px-3 py-1 text-gray-600 hover:bg-gray-100">
              Instructions ▾
            </button>
            <button className="bg-black text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800 transition">
              Turn ON
            </button>
          </div>
        </div>

        <p className="text-sm text-gray-600">
          Automatically generate product titles, descriptions, SEO
          meta-descriptions, and SEO meta-titles when a new product is added to
          your store.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Auto Generate Block */}
          <div className="border border-gray-200 rounded-lg p-4 space-y-2 bg-gray-50">
            <h3 className="font-semibold text-gray-700 text-sm">
              Automatically Generate
            </h3>
            <p className="text-xs text-gray-500">
              Only the selected options will be generated for a product.
            </p>
            {["Title", "Seo meta title", "Description", "URL"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <input type="checkbox" className="accent-green-600" id={item} />
                <label htmlFor={item} className="text-sm text-gray-700">
                  {item}
                </label>
              </div>
            ))}
          </div>

          {/* Save to Store Block */}
          <div className="border border-gray-200 rounded-lg p-4 space-y-2 bg-gray-50">
            <h3 className="font-semibold text-gray-700 text-sm">
              Save to store
            </h3>
            <p className="text-xs text-gray-500">
              First, select the Generate option to enable saving.
            </p>
            {["Title", "Seo meta title", "Description", "URL"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <input type="checkbox" disabled className="accent-blue-500" />
                <label className="text-sm text-gray-400">{item}</label>
              </div>
            ))}
          </div>
        </div>

        {/* Output Language Selection */}
        <div className="flex justify-end items-center pt-4">
          <label htmlFor="output-lang" className="text-sm text-gray-600 mr-2">
            Output Language:
          </label>
          <select
            id="output-lang"
            className="text-sm border border-gray-300 rounded-md px-2 py-1"
          >
            <option>English</option>
            <option>French</option>
            <option>German</option>
            <option>Spanish</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Autopilot;
