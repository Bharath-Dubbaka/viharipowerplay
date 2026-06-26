"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShoppingCart, Eye } from "lucide-react";

export default function MerchandisePage() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "VIHARI GRIT CREWNECK SWEATSHIRT",
      price: 2499.0,
      images: ["/merch/whiteHoodie.jpg"],
      color: "White/Navy Blue",
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: 2,
      name: "CLASSICAL PATIENCE HOODIE",
      price: 3499.0,
      images: ["/merch/hoodieTwo.jpg"],
      color: "Off-White",
      sizes: ["S", "M", "L", "XL", "XXL"],
    },
    {
      id: 3,
      name: "SCG DEFIANCE REPLICA FLEECE",
      price: 3999.0,
      images: ["/merch/brownHoodie.jpg"],
      color: "Desert Beige",
      sizes: ["M", "L", "XL", "XXL"],
    },
    {
      id: 4,
      name: "THE POWERPLAY TRACK TOP",
      price: 2999.0,
      images: ["/merch/hoodie.jpg"],
      color: "Royal Navy",
      sizes: ["S", "M", "L", "XL"],
    },
  ];

  const addToCart = (product, size) => {
    console.log(`Added ${product.name} size: ${size} to cart`);
    alert(`Added ${product.name} (Size: ${size}) to the cart!`);
  };

  return (
    <div className="px-4 py-24 dotted-pattern bg-gray-50">
      <div className="py-4 mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-blue-900 text-center italic underline decoration-amber-500">
          OFFICIAL VIHARI MERCH STORE
        </h1>
      </div>

      {/* Grid mapping */}
      <div className="px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="group relative bg-white p-4 shadow-md rounded-2xl"
          >
            {/* Aspect Square Container with Real Next.js Image */}
            <div
              className="aspect-square relative overflow-hidden bg-slate-100 rounded-xl cursor-pointer"
              onClick={() => setQuickViewProduct(product)}
            >
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <button
              onClick={() => setQuickViewProduct(product)}
              className="absolute right-4 top-4 bg-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition duration-200"
            >
              <Eye size={18} />
            </button>

            <div className="mt-4 flex justify-between items-start">
              <div>
                <h3 className="text-sm font-bold uppercase text-slate-900">
                  {product.name}
                </h3>
                <p className="text-slate-500 text-xs mt-1">
                  Color: {product.color}
                </p>
              </div>
              <span className="text-sm font-bold text-blue-900">
                ₹{product.price}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
}

function QuickViewModal({ product, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-800"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2 gap-6 mt-4">
          {/* Modal Container with Real Next.js Image */}
          <div className="aspect-square relative bg-slate-200 rounded-xl overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-xl font-bold uppercase text-blue-900">
              {product.name}
            </h2>
            <p className="text-lg font-bold mt-2">₹{product.price}.00</p>

            <div className="mt-4">
              <p className="text-sm text-slate-600">Color: {product.color}</p>
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold mb-2">Select Size</p>
              <div className="flex gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-3 py-1 border rounded-lg text-sm ${
                      selectedSize === s
                        ? "bg-slate-900 text-white border-slate-900"
                        : "border-slate-300 text-slate-700"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                onAddToCart(product, selectedSize);
                onClose();
              }}
              className="mt-6 w-full bg-blue-900 text-white py-3 rounded-xl flex items-center justify-center hover:bg-blue-950 font-semibold"
            >
              <ShoppingCart size={18} className="mr-2" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
