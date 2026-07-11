import { useEffect, useState } from "react";
import { fetchProducts, placeOrder, placeCollectionOrder } from "../api";
import ProductTable from "../components/ProductTable";
import { Loader, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import { calculateSeoScore } from "../utils";
import CustomPrompt from "../components/CustomPrompt";
import DescriptionSettings from "../components/DescriptionSettings";

const Bulk = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [selectedCollections, setSelectedCollections] = useState([]);
  const [isCustom, setIsCustom] = useState(false);
  const [customPrompt, setCustomPrompt] = useState("");
  const [language, setLanguage] = useState("English");
  const [selectedTab, setSelectedTab] = useState("URL Handle");
  const [setting, setSetting] = useState("");
  const [collections, setCollections] = useState([]);
  const [showCollections, setShowCollections] = useState(false);

  const LANGUAGES = [
    "English",
    "Spanish",
    "French",
    "German",
    "Italian",
    "Portuguese",
    "Dutch",
    "Russian",
    "Chinese (Simplified)",
    "Chinese (Traditional)",
    "Japanese",
    "Korean",
    "Hindi",
    "Arabic",
    "Bengali",
    "Turkish",
    "Vietnamese",
    "Thai",
    "Indonesian",
    "Polish",
    "Swedish",
    "Norwegian",
    "Finnish",
    "Greek",
    "Hebrew",
    "Urdu",
  ];

  const tabMap = new Map();
  tabMap.set("URL Handle", "url");
  tabMap.set("Meta Description", "meta-desc");
  tabMap.set("Product Description", "description");
  tabMap.set("Page Title", "title");

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetchProducts();
      setProducts(res?.data?.products || []);
      setCollections(res?.data?.collections || []);
    } catch (err) {
      setError("Failed to fetch products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleBulkGenerate = async (actionType) => {
    if (selectedProducts.length === 0) {
      toast("No products selected");
      return;
    }

    try {
      const items = selectedProducts.map((product) => ({
        product: product._id,
      }));

      const data = {
        orderType: actionType,
        items,
        creditsUsed: selectedProducts.length,
        ...(isCustom && { customPrompt }),
        language,
        setting,
      };
      console.log(data);
      const res = await placeOrder(data);
      setSelectedProducts([]);
      toast.success("Order placed successfully 🚀.");
      toast.success("Go to orders page for more details.");
    } catch (error) {
      console.error("Failed to place bulk order:", error);
      toast.error("Error placing order")
    }
  };

  const totalScore = products.reduce(
    (acc, product) => acc + calculateSeoScore(product),
    0
  );
  const averageScore =
    products.length > 0 ? Math.round(totalScore / products.length) : 0;

  if (loading) {
    return (
      <div className="flex h-screen justify-center items-center">
        <Loader size={48} className="animate-spin text-gray-600" />
      </div>
    );
  }

  if (error)
    return <div className="text-red-500 text-center mt-10">{error}</div>;

  const handleCollectionGenerate = async (actionType) => {
    if (selectedCollections.length === 0) {
      toast("No collections selected");
      return;
    }
    const collections = selectedCollections.map((collection) => ({ collection: collection._id }));
    const data = {
        orderType: actionType,
        collections,        
        ...(isCustom && { customPrompt }),
        language,
        setting,
      };
      try {
        const res = await placeCollectionOrder(data);
        setSelectedProducts([]);
        toast.success("Order placed successfully 🚀");
        toast.success("Go to orders page for more details.");
      } catch (error) {
        console.error("Failed to place bulk order:", error);
        toast.error("Error placing order")
      }
  }

  return (
    <div className="flex flex-col px-4 md:px-8 py-6">
      <h1 className="text-[#30303E] mb-6 text-3xl font-semibold">
        Products - Bulk Generator
      </h1>

      <div className="grid grid-cols-2 gap-6">
        <ProductTable
          products={products}
          collections={collections}
          selectedProducts={selectedProducts}
          setSelectedProducts={setSelectedProducts}
          averageScore={averageScore}
          selectedCollections={selectedCollections}
          setSelectedCollections={setSelectedCollections}
          showCollections={showCollections}
          setShowCollections={setShowCollections}
        />

        <div className="bg-white rounded-2xl mt-4 p-6 shadow-lg h-fit space-y-10">
          {selectedProducts.length > 0 && (
            <div className="flex flex-col space-y-6">
              <div className="text-lg font-semibold text-center text-gray-800">
                {selectedProducts.length} product
                {selectedProducts.length > 1 && "s"} selected
              </div>

              {/* Product Tabs */}
              <div className="flex justify-center space-x-4 py-2 rounded-full">
                {[
                  "Product Description",
                  "URL Handle",
                  "Meta Description",
                  "SEO Page Title",
                ].map((tab, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedTab(tab)}
                    className={`px-4 py-2 font-medium text-sm rounded transition ${
                      selectedTab === tab
                        ? "text-black bg-gray-300 rounded-full"
                        : "text-gray-500 hover:text-black"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Custom Prompt & Settings for Products */}
              {selectedTab === "Product Description" && (
                <>
                  <CustomPrompt
                    isCustom={isCustom}
                    setIsCustom={setIsCustom}
                    customPrompt={customPrompt}
                    setCustomPrompt={setCustomPrompt}
                    LANGUAGES={LANGUAGES}
                    language={language}
                    setLanguage={setLanguage}
                  />
                  <DescriptionSettings
                    setting={setting}
                    setSetting={setSetting}
                  />
                </>
              )}

              {/* Language Selector */}
              <div className="space-y-2">
                <label
                  htmlFor="language"
                  className="text-sm font-medium text-gray-700"
                >
                  Select Language Of {selectedTab}
                </label>
                <div className="relative w-full">
                  <select
                    name="language"
                    id="language"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-800 transition appearance-none"
                  >
                    {LANGUAGES.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                  <Sparkles
                    size={18}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400 pointer-events-none"
                  />
                </div>
              </div>

              <button
                className="bg-black text-white rounded-lg py-2"
                onClick={() =>
                  handleBulkGenerate(tabMap.get(selectedTab), "product")
                }
              >
                Generate {selectedProducts.length} {selectedTab}
              </button>
            </div>
          )}

          {selectedCollections.length > 0 && (
            <div className="flex flex-col space-y-6 pt-6">
              <div className="text-lg font-semibold text-center text-gray-800">
                {selectedCollections.length} collection
                {selectedCollections.length > 1 && "s"} selected
              </div>

              <div className="flex justify-center space-x-4 py-2 rounded-full">
                {[
                  "URL Handles",
                  "Descriptions",
                  "Meta Descriptions",
                  "Page Title",
                ].map((tab, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedTab(tab)}
                    className={`px-4 py-2 font-medium text-sm rounded transition ${
                      selectedTab === tab
                        ? "text-black bg-gray-300 rounded-full"
                        : "text-gray-500 hover:text-black"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Custom Prompt & Settings for Products */}
              {selectedTab === "Descriptions" && (
                <>
                  <CustomPrompt
                    isCustom={isCustom}
                    setIsCustom={setIsCustom}
                    customPrompt={customPrompt}
                    setCustomPrompt={setCustomPrompt}
                    LANGUAGES={LANGUAGES}
                    language={language}
                    setLanguage={setLanguage}
                  />
                  <DescriptionSettings
                    setting={setting}
                    setSetting={setSetting}
                  />
                </>
              )}
              <div className="space-y-2">
                <label
                  htmlFor="language-collections"
                  className="text-sm font-medium text-gray-700"
                >
                  Select Language For Collections
                </label>
                <div className="relative w-full">
                  <select
                    name="language-collections"
                    id="language-collections"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-800 transition appearance-none"
                  >
                    {LANGUAGES.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                  <Sparkles
                    size={18}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400 pointer-events-none"
                  />
                </div>
              </div>

              <button
                className="bg-black text-white rounded-lg py-2"
                onClick={() =>
                  handleCollectionGenerate(tabMap.get(selectedTab))
                }
              >
                Generate {selectedCollections.length} Collection {selectedTab}
              </button>
            </div>
          )}

          {selectedProducts.length === 0 &&
            selectedCollections.length === 0 && (
              <div className="text-center text-gray-500 py-12">
                No products or collections selected
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Bulk;
