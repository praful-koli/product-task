import React, { createContext,  useEffect,  useState } from 'react'
export let productsContext = createContext();
import { productApi } from '../api/productApi';
function ProductContext(props) {
  const [productData, setproductData] = useState([]);

 useEffect( () => {
     const fetchProducts = async () => {
     const {data} = await productApi();
     setproductData(data);
  };

  fetchProducts();
 }, [])
 
  return (
    <productsContext.Provider  value={[productData]}>
        {props.children}
    </productsContext.Provider >
  )
}

export default ProductContext

