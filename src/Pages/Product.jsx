import React from "react";

const Product = ({ product }) => {
  const {name,image,price,category} = product;
  return (
    <div className="card bg-base-100  shadow-sm hover:scale-105 transition ease-in-out">
      <figure className="h-40 overflow-hidden">
        <img
          src={image}
          alt="Shoes"
          className="w-full object-cover"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>
          Category : {category}
        </p>
        <p>Price : ${price}</p>
        <div className="card-actions justify-end">
          <button className="btn btn-info">View Details</button>
        </div>
      </div>
    </div>
  );
};

export default Product;
