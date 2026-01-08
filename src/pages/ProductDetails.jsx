import React, { useContext, useState } from 'react';
import { Star, ShoppingCart, Heart, Truck, Shield, RefreshCw } from 'lucide-react';
import { useParams } from 'react-router-dom';
import  { productsContext } from '../context/ProductContext';

export default function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [data] = useContext(productsContext)
  const {id} = useParams()
  const productData = data.find((ele) => ele.id == id)

  
  console.log('productdata  : ' ,productData)
  const product = {
    id: productData.id,
    title: productData.title,
    price: productData.price,
    description: productData.description,
    category: productData.category,
    image: productData.image,
    rating: {
      rate: productData.rating.rate,
      count: productData.rating.count
    }
  };

  const sizes = ['Small', 'Medium', 'Large', 'X-Large'];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={18}
        className={index < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Image Section */}
            <div className="space-y-4">
              <div className="bg-gray-800 rounded-lg p-8 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-96 w-auto object-contain"
                />
              </div>
            </div>

            {/* Product Info Section */}
            <div className="space-y-6">
              <div>
                <p className="text-sm text-gray-400 uppercase tracking-wide mb-2">
                  {product.category}
                </p>
                <h1 className="text-3xl font-bold text-white mb-4">
                  {product.title}
                </h1>
                
                {/* Rating */}
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center">
                    {renderStars(product.rating.rate)}
                  </div>
                  <span className="text-sm text-gray-400">
                    {product.rating.rate} ({product.rating.count} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">
                    ${product.price}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Size Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Select Size
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-2 px-4 border rounded-md text-sm font-medium transition-colors ${
                        selectedSize === size
                          ? 'border-blue-500 bg-blue-500 text-white'
                          : 'border-gray-600 text-gray-300 hover:border-gray-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Quantity
                </label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-md border border-gray-600 text-white flex items-center justify-center hover:bg-gray-800"
                  >
                    -
                  </button>
                  <span className="text-lg font-medium w-12 text-center text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-md border border-gray-600 text-white flex items-center justify-center hover:bg-gray-800"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                  <ShoppingCart size={20} />
                  <span>Add to Cart</span>
                </button>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-3 rounded-lg border transition-colors ${
                    isFavorite
                      ? 'border-red-500 bg-red-500 text-white'
                      : 'border-gray-600 text-gray-400 hover:border-gray-500'
                  }`}
                >
                  <Heart size={24} className={isFavorite ? 'fill-current' : ''} />
                </button>
              </div>

              {/* Features */}
              <div className="border-t border-gray-800 pt-6 space-y-4">
                <div className="flex items-center space-x-3 text-gray-400">
                  <Truck size={20} />
                  <span className="text-sm">Free shipping on orders over $50</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <RefreshCw size={20} />
                  <span className="text-sm">30-day return policy</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <Shield size={20} />
                  <span className="text-sm">2-year warranty included</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}




