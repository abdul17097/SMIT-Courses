import React from "react";

// export const ProductCard = (props) => {
//   console.log(props);
// export const ProductCard = ({ data }) => {
export const ProductCard = ({
  data: { title, description, availableStock, price },
}) => {
  return (
    <div className="w-72 rounded-xl border border-gray-200 bg-white p-5 shadow-md transition hover:shadow-lg">
      <h2 className="mb-2 text-xl font-bold text-gray-800">{title}</h2>

      <p className="mb-4 text-sm text-gray-600">{description}</p>

      <h3 className="mb-3 text-2xl font-bold text-green-600">{price}</h3>

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Available Stock</span>

        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
          {availableStock} Items
        </span>
      </div>
    </div>
  );
};
