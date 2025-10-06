import React, { useState } from "react";
import { useProducts } from "../Hooks/useProducts";
import Product from "./Product";

const Products = () => {
  const { products } = useProducts();
  const [searchValue , setSearchValue] = useState("");
//   console.log(products, loading);
  console.log(searchValue);
  const term = searchValue.trim().toLocaleLowerCase();
  const searchProducts = term ? products.filter(product => product.name.toLocaleLowerCase().includes(term)) : products;

  return (
    <div className="mt-30">
      <div className="flex justify-between">
        <h1 className="font-bold text-2xl"> All Products </h1>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input value={searchValue} onChange={(e)=> setSearchValue(e.target.value)}  type="search"  placeholder="Search" />
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
        {
            searchProducts.length ? searchProducts.map((product) => (
          <Product key={product.id} product={product}></Product>
        )): <p className="font-semibold text-center col-span-full">No product found</p>
        }
      </div>
    </div>
  );
};

export default Products;
