import { useEffect, useState } from "react";
import { fetchProducts, placeCollectionOrder, placeOrder } from "../api";
import ProductTable from "../components/ProductTable";
import { ChevronLeft, ChevronRight, Loader } from "lucide-react";
import toast from "react-hot-toast";

const UrlBulk = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [selectedCollections, setSelectedCollections] = useState([]);
  const [collections, setCollections] = useState([]);
  const [showCollections, setShowCollections] = useState(false);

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

  if (loading)
    return (
      <div className="flex h-screen justify-center items-center">
        <Loader size={48} className="animate-spin text-gray-600" />
      </div>
    );
  if (error) return <div>{error}</div>;

  const handleBulkGenerate = async () => {
    if (selectedProducts.length === 0) return alert("No products selected");

    try {
      const items = selectedProducts.map((product) => ({
        product: product._id,
      }));

      const data = {
        orderType: "url",
        items,
        creditsUsed: selectedProducts.length,
      };

      console.log("Bulk order payload:", data);
      const res = await placeOrder(data);
      setSelectedProducts([]);
      console.log("Bulk order placed:", res.data);
      toast.success("Order placed successfully 🚀");
    } catch (error) {
      console.error("Failed to place bulk order:", error);
    }
  };

  const handleCollectionGenerate = async () => {
    if (selectedCollections.length === 0) {
      toast("No collections selected");
      return;
    }
    const collections = selectedCollections.map((collection) => ({ collection: collection._id }));
    const data = {
        orderType: 'url',
        collections,                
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
    <div className="flex flex-col p-6">
      <h1 className="text-[#30303E] my-5 text-4xl">
        Url handle generator
      </h1>
      <div className="flex justify-between items-center rounded bg-white px-4 py-4">
        <h1 className="font-bold text-[#30303E]">
          Bulk action on all Selected products
        </h1>
        {selectedProducts.length > 0 && (
          <div className="flex items-center gap-4">
            <p>{selectedProducts.length} selected</p>
            <button
              onClick={handleBulkGenerate}
              className="bg-black text-white p-2 rounded"
            >
              {`Generate ${selectedProducts.length} Bulk Url Handles`}
            </button>
          </div>
        )}
        {selectedCollections.length > 0 && (
          <div className="flex items-center gap-4">
            <p>{selectedCollections.length} selected</p>
            <button
              onClick={handleCollectionGenerate}
              className="bg-black text-white p-2 rounded"
            >
              {`Generate ${selectedCollections.length} Collection Url Handles`}
            </button>
          </div>
        )}
      </div>
      <div className="w-full  gap-4">
        <ProductTable
          products={products}
          collections={collections}
          selectedProducts={selectedProducts}
          setSelectedProducts={setSelectedProducts}
          selectedCollections={selectedCollections}
          setSelectedCollections={setSelectedCollections}
          showCollections={showCollections}
          setShowCollections={setShowCollections}
        />
      </div>
    </div>
  );
};

export default UrlBulk;
