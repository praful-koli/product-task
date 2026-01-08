import React, { useContext } from "react";
import { productsContext } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";
import { Link, Links } from "react-router-dom";

function Products() {
  const [data] = useContext(productsContext);
  console.log(data);
  return (
    <div className=" bg-black  w-full px-25 py-20 flex  justify-center  flex-wrap gap-8.5 ">
      {data ? (
        data.map((ele, idx) => {
            
          return <Link key={idx} to={`/products/${ele.id}`}> <ProductCard  img={ele.image} price={ele.price} /></Link>;
        })
      ) : (
        <h1>Loding ......</h1>
      )}
    </div>
  );
}

export default Products;
