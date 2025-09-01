import { useState,useContext } from "react";

import { CartContext } from "../context/cartcontext";



const ProuductCard = ({ img, name, price,product}) => {

    const {cartItems,addToCart} = useContext(CartContext)
  const [liked, setliked] = useState(false);
  const toggle = () => {
    // Functionality for toggling the heart icon can be added here
    setliked(!liked);
  };
 
   
  return (
    < >
    
      <div className="col-lg-2 col-md-3 col-sm-4  mb-4 mx-3 ">
        <div className="card">
          <div className="img-container card  shadow-lg  ">
            <img src={img} className="img-card img-fluid  position-relative" alt={name} />
             <button className="add-btn px-1" onClick={()=>addToCart()} >Add to Cart</button>
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <h6
                  style={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "block",
                    maxWidth: "100%",
                    whiteSpace: "nowrap",
                  }}
                  className="card-title fw-bolder  "
                >
                  {name}
                </h6>
                <span className="icon">
                  <i
                    onClick={toggle}
                    style={{ color: liked ? "orangered" : " #3fb495ff" }}
                    className="fa-solid fa-heart fs-5"
                  ></i>
                </span>
              </div>
              <p className="card-text">{price}</p>
              
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProuductCard;
