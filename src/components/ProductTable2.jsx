import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";

const ProductTable2 = ({
  products,
  selectedProduct,
  setSelectedProduct,
  currentPage,
  totalPages,
  goToNextPage,
  goToPrevPage,
}) => {
  return (
    <div className="w-full bg-white mt-4 rounded-lg p-6 shadow-lg overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3">Select</th>
            <th className="px-6 py-3 text-left font-medium">Image</th>
            <th className="p-3">Product</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((product) => (
              <tr
                key={product.productTitle + product.productUrlHandle}
                className={`border-b ${
                  selectedProduct?.productUrlHandle === product.productUrlHandle
                    ? "bg-gray-50"
                    : ""
                }`}
              >
                <td className="p-3">
                  <input
                    type="radio"
                    name="selectedProduct"
                    checked={
                      selectedProduct?.productUrlHandle ===
                      product.productUrlHandle
                    }
                    onChange={() => setSelectedProduct(product)}
                  />
                </td>
                <td className="px-6 py-4">
                  <img
                    src={product.images[0]?.imageUrl}
                    alt={product.productTitle}
                    className="w-12 h-12 object-cover rounded"
                  />
                </td>
                <td className="p-3 font-semibold">{product.productTitle}</td>
                
              </tr>
            ))
          ) : (
            <tr>
              <td className="p-3" colSpan="3">
                No products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="flex items-center justify-center mt-4 space-x-4">
        <button
          onClick={goToPrevPage}
          disabled={currentPage === 1}
          className="bg-gray-100 hover:bg-gray-200 text-black p-2 rounded-full shadow"
        >
            <ChevronLeft />
        </button>
        <span className="font-medium">{`Page ${currentPage} of ${totalPages}`}</span>
        <button
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
          className="bg-gray-100 hover:bg-gray-200 text-black p-2 rounded-full shadow"
        >
          <ChevronRight />  
        </button>
      </div>
    </div>
  );
};

export default ProductTable2;
