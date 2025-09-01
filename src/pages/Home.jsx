import React from "react";
import Header from "../components/header";
import Hero from "../components/hero";
import Categories from "../components/categories";
import Prouductcard from "../components/prouductcard";
import ProductTabs from "../components/productTabs";
// import CartDetails from "../components/cartDetails";
// import { products } from "../../data";

const Home = () => {
  
  return (
    <>
      <Hero />
       
      <Categories />
      {/* <div className="ms-3" ><h1 style={{fontWeight:'700'}}>Product Overview</h1></div> */}
      <ProductTabs />
      {/* <div className=" my-5 container  d-flex justify-content-center align-items-center flex-wrap gap-3">
        {products.map((product, index) => (
          <Prouductcard
            key={index}
            img={product.img}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
      <div className="  d-flex justify-content-center align-items-center my-5">
        <button className="herobtn btn3 fs-5">Load More</button>
        </div> */}
    </>
  );
};

export default Home;
