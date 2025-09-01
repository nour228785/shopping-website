import Prouductcard from "./prouductcard";
import { products } from "../data";
import { useState } from "react";

 const categories = ["All","Women","Men", "Shoes","Accessories"];
const ProductTabs = () => {
 
  const [activeTab, setActiveTab] = useState("All");
  const filtered = activeTab ==="All" ?products :products.filter((product) => product.category === activeTab);

  return (
    <>
    <h2 className="text-center">Product Overview</h2>
      <div className="container my-5">
        <ul className="nav nav-category   d-flex justify-content-center align-items-center">
          {categories.map((category, index) => (
            <li className="nav-item" key={index}>
              <button
                className={`nav-link ${activeTab === category ? "active" : ""}`}
                onClick={() => setActiveTab(category)}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
        <div className="row my-5 d-flex justify-content-center align-items-center flex-wrap gap-3">
          {filtered.map((product, index) => (
            <Prouductcard
              key={index}
              img={product.img}
              name={product.name}
              price={product.price}
              
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductTabs;
