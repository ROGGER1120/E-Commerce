import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [Loading,setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (Loading) {
    return <div className="p-10 m-7 text-center text-2xl font-semibold">Loading...</div>;
  }
  if (!product) {
    return <div className="p-10 m-7 text-center text-2xl font-semibold">Product not found</div>;
  }
  return (
    <div className="p-10 m-7">
      <div className="p-6 rounded-lg shadow-lg bg-white text-black max-w-2xl mx-auto">
        <div className="flex justify-center items-center">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-60 w-60 object-cover rounded-lg"
          />
        </div>
        <h1 className="text-3xl font-bold text-center mt-4">{product.title}</h1>
        <p className="text-blue-500 text-center text-lg mt-2">{product.category}</p>
        <p className="text-gray-600 text-justify mt-4">{product.description}</p>
        <p className="text-3xl font-bold text-center mt-6">
          ${product.price}
        </p>
      </div>
    </div>
  );
}

export default ProductDetails;
