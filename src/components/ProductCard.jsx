import React from "react";

function ProductCard({ img, price }) {
  return (
    <div className="h-96 w-60 p-3 rounded-2xl bg-gray-900">
      <div className="flex flex-col  h-full w-full">
        <div className="h-60 overflow-hidden">
          <img src={img} className="h-full w-full object-fill" alt={'iamge'} />
        </div>

        <div className="flex-1 items-center flex justify-between  text-white py-2">
          <h1 className="text-lg font-semibold">${price}</h1>
          <button className="px-8 py-1.5 bg-blue-500 text-[20px] font-normal rounded-md">Buy</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
