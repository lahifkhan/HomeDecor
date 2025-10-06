import React from "react";
import { useProducts } from "../Hooks/useProducts";
import Product from "./Product";
import { NavLink } from "react-router";

const Home = () => {
  const { products } = useProducts();
  const featuredProduct = products.slice(0,6);
  console.log(products);
  return (
    <div className="mt-30">
        <div className="flex justify-between">
            <h1 className="font-bold text-2xl">Featured Product </h1>
            <NavLink to={"/products"} className="btn">See All</NavLink>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
        {featuredProduct.map((product) => (
          <Product key={product.id} product={product}></Product>
        ))}
      </div>
    </div>
  );
};

export default Home;
