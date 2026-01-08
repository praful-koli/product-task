import React, { useContext } from "react";
import { productsContext } from "../context/ProductContext";
import { Link } from "react-router-dom";

function Home() {
  let [data] = useContext(productsContext);
  console.log(data);
  return (
    <div className="bg-black w-full h-screen flex items-start  justify-center ">
      <div className="box flex flex-col items-center justify-center gap-8 mt-25">
        <h1 className="text-white text-6xl ">Welcome to BB Stroe </h1>
        <Link
          className="px-8 py-3.5 bg-blue-500 text-white font-semibold text-2xl"
          to={"/products"}
        >
          Expolre Producs
        </Link>
      </div>
    </div>
  );
}

export default Home;
