import React from 'react'
import { useState,useEffect } from 'react';
import ProductDetails from './ProductDetails';
import { Link , useNavigate } from 'react-router-dom';

function ProductList() {
    const [products, setProducts] = useState([]);
    const APIfetch = async () => {
        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();
        console.log(data);
        setProducts(data.products);
    };
    useEffect(() => {
        APIfetch();
    }, []);
      const navigate = useNavigate();
     const handleNavigate = (id) => {
    navigate(`/productsdetails/${id}`);
  };
  return (
    <div className='p-10 grid grid-cols-3 gap-6 m-7'>
        {products.map((product) => (
            <div className='p-4 rounded-lg shadow-lg align-center justify-center bg-gradient-to-b bg-white-500 text-s text-black block' key={product.id}>
            <div className='flex justify-center items-center w-full'>
            <img src={product.thumbnail} className='h-40 w-40 ' />
            </div>
            <p className='text-2xl font-semibold p-3'>{product.title}</p>
            <p className='text-65 text-justify p-2 text-blue-500 font-medium'>{product.category} </p>
            <p className='p-2 text-gray-500 mb-4 font-medium'>{product.description}</p>
            <p className='font-bold text-3xl font-sans p-2 mb-2'>${product.price} </p>
            <button  onClick={() => handleNavigate(product.id)} className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl w-full h-13'>View Details</button>
            </div>
        ))}
    </div>
  )
}

export default ProductList