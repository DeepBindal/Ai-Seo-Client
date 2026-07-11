import { useEffect, useState } from "react";
import { fetchProducts, placeCollectionOrder, placeOrder } from "../api";
import ProductTable from "../components/ProductTable";
import { ChevronLeft, ChevronRight, Loader } from "lucide-react";
import toast from "react-hot-toast";
import { calculateSeoScore } from "../utils";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showCollections, setShowCollections] = useState(false);
  const [collections, setCollections] = useState([]);
  const [selectedCollections, setSelectedCollections] = useState([]);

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

  useEffect(() => {
    // Reset both slide & image index when products change
    setCurrentSlide(0);
    setCurrentImageIndex(0);
  }, [selectedProducts]);

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === selectedProducts.length - 1 ? 0 : prev + 1
    );
    setCurrentImageIndex(0);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? selectedProducts.length - 1 : prev - 1
    );
    setCurrentImageIndex(0);
  };

  if (loading)
    return (
      <div className="flex h-screen justify-center items-center">
        <Loader size={48} className="animate-spin text-gray-600" />
      </div>
    );
  if (error) return <div>{error}</div>;
  const totalScore = products.reduce(
    (acc, product) => acc + calculateSeoScore(product),
    0
  );
  const averageScore =
    products.length > 0 ? Math.round(totalScore / products.length) : 0;

  const handleBulkGenerate = async () => {
    if (selectedProducts.length === 0) return alert("No products selected");

    try {
      let totalCredits = 0;

      // First, compute totalCredits
      selectedProducts.forEach((product) => {
        totalCredits += product.images.length;
      });

      // Then, prepare items array
      const items = selectedProducts.map((product) => ({
        product: product._id,
      }));

      const data = {
        orderType: "bulk-alt",
        items,
        creditsUsed: totalCredits,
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

  const handleGenerate = async (productId, image) => {
    try {
      const data = {
        orderType: "single-alt",
        creditsUsed: 1,
        items: [
          {
            product: productId,
            image: {
              shopifyImageId: image.shopifyImageId,
              imageUrl: image.imageUrl,
            },
          },
        ],
      };
      console.log(data);
      const res = await placeOrder(data);
      console.log("Single order placed:", res.data);
      toast.success("Order placed successfully 🚀");
      toast.success("Go to orders page for more details.");
    } catch (error) {
      console.error("Failed to place single image order:", error);
    }
  };

  const handleCollectionGenerate = async () => {
    if (selectedCollections.length === 0) {
      toast("No collections selected");
      return;
    }
    const collections = selectedCollections.map((collection) => ({
      collection: collection._id,
    }));
    const data = {
      orderType: "bulk-alt",
      collections,
    };
    try {
      const res = await placeCollectionOrder(data);
      setSelectedProducts([]);
      toast.success("Order placed successfully 🚀");
      toast.success("Go to orders page for more details.");
    } catch (error) {
      console.error("Failed to place bulk order:", error);
      toast.error("Error placing order");
    }
  };

  return (
    <div className="flex flex-col p-6 space-y-6">
      <h1 className="text-[#30303E] my-5 text-4xl font-bold">
        Products - Alt text generator
      </h1>

      <div className="flex justify-between items-center rounded bg-white px-6 py-4 shadow">
        <h1 className="font-semibold text-lg text-[#30303E]">
          Bulk action on all Selected products
        </h1>
        {showCollections ? (
          <button
            onClick={handleCollectionGenerate}
            className="bg-black hover:bg-gray-900 text-white px-4 py-2 rounded-lg transition-all duration-200"
          >
            Generate Collection Alt Text
          </button>
        ) : (
          <button
            onClick={handleBulkGenerate}
            className="bg-black hover:bg-gray-900 text-white px-4 py-2 rounded-lg transition-all duration-200"
          >
            Generate Bulk Alt Text
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Left Section: Product Table */}
        <div className="bg-white p-4 rounded-xl shadow overflow-hidden">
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
        </div>

        {/* Right Section: Preview or Collections */}
        <div className="bg-white p-4 rounded-xl shadow flex flex-col items-center">
          {showCollections ? (
            selectedCollections.length > 0 ? (
              <>
                <div className="text-lg text-gray-700 font-semibold mb-4">
                  {selectedCollections.length} Collections Selected
                </div>
                <ul className="w-full space-y-2">
                  {selectedCollections.map((collection, idx) => (
                    <li
                      key={collection.id || idx}
                      className="bg-gray-50 px-4 py-2 rounded-lg border border-gray-200 text-center"
                    >
                      {collection.title || `Collection ${idx + 1}`}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="text-center text-gray-500 mt-10">
                No collections selected
              </div>
            )
          ) : selectedProducts.length > 0 ? (
            <>
              <div className="flex items-center justify-center space-x-4 w-full mb-6">
                <button
                  onClick={prevSlide}
                  className="bg-gray-100 hover:bg-gray-200 text-black p-2 rounded-full shadow transition"
                >
                  <ChevronLeft />
                </button>
                <span className="text-gray-700 font-medium">
                  {currentSlide + 1} / {selectedProducts.length}
                </span>
                <button
                  onClick={nextSlide}
                  className="bg-gray-100 hover:bg-gray-200 text-black p-2 rounded-full shadow transition"
                >
                  <ChevronRight />
                </button>
              </div>

              <img
                src={
                  selectedProducts[currentSlide].images[currentImageIndex]
                    ?.imageUrl
                }
                alt={selectedProducts[currentSlide].productTitle}
                className="w-48 h-48 object-cover rounded-lg border border-gray-300 shadow-md mb-4"
              />

              <div className="font-semibold text-xl text-center text-[#30303E] mb-4">
                {selectedProducts[currentSlide].productTitle}
              </div>

              <div className="flex flex-col gap-4 w-full">
                {selectedProducts[currentSlide].images.map((img, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center bg-gray-50 px-4 py-2 rounded-lg border border-gray-200"
                  >
                    <img
                      src={img.imageUrl}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-14 h-14 object-cover rounded-lg border"
                    />
                    <button
                      className="bg-black hover:bg-gray-900 text-white px-4 py-1.5 rounded-lg transition"
                      onClick={() =>
                        handleGenerate(selectedProducts[currentSlide]._id, img)
                      }
                    >
                      Generate
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center text-gray-500 mt-10">
              No products selected
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
