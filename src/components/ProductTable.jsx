import { useState } from "react";
import { calculateSeoScore } from "../utils";
import { ScoreRing } from "./ScoreRing";
import { useResolvedPath } from "react-router-dom";
import ContentPanel from "./ContentPanel";
import Search from "./Search";
const ProductTable = ({
  products,
  collections,
  selectedProducts,
  setSelectedProducts,
  averageScore,
  selectedCollections,
  setSelectedCollections,
  showCollections,
  setShowCollections,
}) => {
  const [sortKey, setSortKey] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");

  const [search, setSearch] = useState("");
  const path = useResolvedPath();
  const handleCheckboxChange = (product) => {
    if (selectedProducts.some((p) => p._id === product._id)) {
      setSelectedProducts((prev) => prev.filter((p) => p._id !== product._id));
    } else {
      setSelectedProducts((prev) => [product, ...prev]);
    }
  };

  const isSelected = (product) =>
    selectedProducts.some((p) => p._id === product._id);

  const handleCollectionCheckboxChange = (collection) => {
    if (selectedCollections.some((c) => c._id === collection._id)) {
      setSelectedCollections((prev) =>
        prev.filter((c) => c._id !== collection._id)
      );
    } else {
      setSelectedCollections((prev) => [collection, ...prev]);
    }
  };

  const isCollectionSelected = (collection) =>
    selectedCollections.some((c) => c._id === collection._id);

  const regex = new RegExp(search, "i");
  const filtered = products.filter((item) => regex.test(item.productTitle));

  const sortedProducts = [...(search.length < 3 ? products : filtered)].sort(
    (a, b) => {
      const aDate = new Date(a[sortKey]);
      const bDate = new Date(b[sortKey]);
      return sortOrder === "asc" ? aDate - bDate : bDate - aDate;
    }
  );

  const getStatusColor = (status) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-100 text-green-700";
      case "DRAFT":
        return "bg-yellow-100 text-yellow-700";
      case "ARCHIVED":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="col-span-1 bg-white shadow-xl rounded-2xl mt-4 p-6 w-full">
      {/* Header Section */}
      {!showCollections &&
        path.pathname !== "/products" &&
        path.pathname !== "/bulk-url" && (
          <div className="flex items-center justify-between flex-col w-full">
            <ContentPanel score={averageScore} />
            <Search
              search={search}
              setSearch={setSearch}
              setSortKey={setSortKey}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              sortKey={sortKey}
            />
          </div>
        )}

      <div className="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-lg text-sm font-medium text-gray-600 mb-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4">

              {!showCollections && (
                  <input
                    type="checkbox"
                    checked={(search.length >= 3 ? filtered : products).every(
                      (p) => selectedProducts.some((sp) => sp._id === p._id)
                    )}
                    onChange={(e) => {
                      const productList =
                        search.length >= 3 ? filtered : products;
                      if (e.target.checked) {
                        const newSelections = productList.filter(
                          (p) =>
                            !selectedProducts.some((sp) => sp._id === p._id)
                        );
                        setSelectedProducts((prev) => [
                          ...newSelections,
                          ...prev,
                        ]);
                      } else {
                        const newSelections = selectedProducts.filter(
                          (sp) => !productList.some((p) => p._id === sp._id)
                        );
                        setSelectedProducts(newSelections);
                      }
                    }}
                  />
              )}
            </div>

            <button
              onClick={() => {
                setShowCollections(false);
              }}
              className={`rounded-lg ${
                !showCollections && "bg-gray-300"
              } px-2 py-1`}
            >
              Products
            </button>
          </div>

          
            <button
              onClick={() => {
                setShowCollections(true);
              }}
              className={`px-2 py-1 rounded-lg ${
                showCollections && "bg-gray-300"
              }`}
            >
              Collections
            </button>
          
        </div>
        <div className="flex items-center gap-6">
          {!showCollections && <span>SEO Score</span>}
          {!showCollections && path.pathname === "/bulk-alt" && (
            <span className="w-[120px] text-center">Action</span>
          )}
        </div>
      </div>

      <div className="space-y-3 bg-white max-h-[500px] custom-scrollbar overflow-y-auto pr-2">
        {showCollections ? (
          collections.length === 0 ? (
            <div className="text-center text-gray-500 py-6">
              No collections found.
            </div>
          ) : (
            collections.map((collection) => (
              <div
                key={collection._id}
                className="flex items-center justify-between bg-white rounded-lg px-4 py-3"
              >
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    checked={isCollectionSelected(collection)}
                    onChange={() => handleCollectionCheckboxChange(collection)}
                  />

                  <div>
                    <div className="font-medium">
                      {collection.collectionTitle}
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full mt-1 inline-block ${getStatusColor(
                        collection.collectionStatus?.toUpperCase()
                      )}`}
                    >
                      {collection.collectionStatus || "UNKNOWN"}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )
        ) : search.length >= 3 && filtered.length === 0 ? (
          <div className="text-center text-gray-500 py-6">
            No products match your search.
          </div>
        ) : (
          sortedProducts.map((product) => {
            const score = calculateSeoScore(product);
            return (
              <div
                key={product._id}
                className="flex items-center justify-between bg-white rounded-lg px-4 py-3"
              >
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    checked={isSelected(product)}
                    onChange={() => handleCheckboxChange(product)}
                  />
                  <img
                    src={product.images[0]?.imageUrl}
                    alt={product.productTitle}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div>
                    <div className="font-medium">{product.productTitle}</div>

                    {path.pathname === "/bulk-url" && (
                      <div className="text-sm text-gray-600 mt-1">
                        <span className="font-medium">Handle:</span>{" "}
                        {product.productUrlHandle}
                      </div>
                    )}

                    <span
                      className={`text-xs px-2 py-1 rounded-full mt-1 inline-block ${getStatusColor(
                        product.productStatus
                      )}`}
                    >
                      {product.productStatus || "UNKNOWN"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <ScoreRing score={score} />
                  {path.pathname === "/bulk-alt" && (
                    <button
                      className={`${
                        product.altTextGenerated
                          ? "bg-gray-200 text-gray-500"
                          : "bg-black text-white"
                      } px-4 py-2 rounded-full text-sm font-medium`}
                      disabled={product.altTextGenerated}
                    >
                      Generate Alt Text
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ProductTable;
