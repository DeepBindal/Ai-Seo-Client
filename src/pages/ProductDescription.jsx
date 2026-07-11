import { useEffect, useState } from "react";
import { fetchProducts, placeOrder } from "../api";
import ProductTable from "../components/ProductTable";
import { ChevronLeft, ChevronRight, Loader } from "lucide-react";
import ProductTable2 from "../components/ProductTable2";
import toast from "react-hot-toast";

const ProductDescription = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedProduct, setSelectedProduct] = useState();
  const [isCustom, setIsCustom] = useState(false);
  const [customPrompt, setCustomPrompt] = useState("");
  const [language, setLanguage] = useState("English");
  const LANGUAGES = [
    "English",
    "Hindi",
    "French",
    "Spanish",
    "Japanese",
    "Korean",
    "Mandarin",
  ];

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetchProducts();
      setProducts(res?.data?.products || []);
    } catch (err) {
      setError("Failed to fetch products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8; // You can adjust this as needed

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const totalPages = Math.ceil(products.length / productsPerPage);

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const goToPrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleSubmit = async (actionType) => {
    const data = {
      orderType: actionType,
      creditsUsed: 1,
      items: [{ product: selectedProduct._id }],
      ...(isCustom && { customPrompt }),
      ...(isCustom && { language }),
    };
    const res = await placeOrder(data);
    console.log(res.data);
    toast.success('Order placed successfully 🚀')
  };

  if (loading)
    return (
      <div className="flex h-screen justify-center items-center">
        <Loader size={48} className="animate-spin text-gray-600" />
      </div>
    );
  if (error) return <div>{error}</div>;

  return (
    <div className="flex flex-col p-6">
      <h1 className="text-[#30303E] my-5 text-4xl">
        Products - Description / Url-Handle / Meta Description generator
      </h1>
      <div className="flex justify-center gap-4">
        <ProductTable2
          products={currentProducts}
          selectedProduct={selectedProduct}
          setSelectedProduct={setSelectedProduct}
          currentPage={currentPage}
          totalPages={totalPages}
          goToNextPage={goToNextPage}
          goToPrevPage={goToPrevPage}
        />

        <div className="h-full  bg-white text-black mt-4 rounded-lg p-6 shadow-lg flex flex-col w-full">
          <h1 className="font-bold text-xl mb-4 text-[#30303E]">
            Selected Product
          </h1>
          {selectedProduct ? (
            <div className="flex flex-col items-center space-y-4">
              {selectedProduct?.images?.length > 0 ? (
                <img
                  src={selectedProduct.images[0].imageUrl}
                  alt={selectedProduct.productTitle}
                  className="w-48 h-48 object-cover rounded-lg border border-gray-200"
                />
              ) : (
                <div className="w-48 h-48 flex items-center justify-center border border-gray-200 rounded-lg text-gray-400">
                  No Image
                </div>
              )}
              <div className="font-semibold text-lg text-center">
                {selectedProduct.productTitle}
              </div>
              <div className="flex flex-col w-full">
                <button
                  onClick={() => handleSubmit("description")}
                  className="bg-black text-white px-4 py-2 rounded mt-2 cursor-pointer"
                >
                  Generate Description
                </button>
                <button
                  onClick={() => handleSubmit("url")}
                  className="bg-black text-white px-4 py-2 rounded mt-2 cursor-pointer"
                >
                  Generate Url Handle
                </button>
                <button
                  onClick={() => handleSubmit("meta-desc")}
                  className="bg-black text-white px-4 py-2 rounded mt-2 cursor-pointer"
                >
                  Generate Meta Description
                </button>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="bg-red-500 text-white px-4 py-2 rounded mt-2 cursor-pointer"
                >
                  Clear Selection
                </button>
              </div>
              
            </div>
          ) : (
            <div className="text-center text-gray-600 mt-10">
              No product selected
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDescription;
