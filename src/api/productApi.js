
  import axios from 'axios'
   export const productApi = async() => {
       return   await axios.get('https://fakestoreapi.com/products')
  }