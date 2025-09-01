import React, { useState, useContext } from "react";
import logo1 from "../assets/images/logo1.jpg";
import { Link } from "react-router-dom";
import "../App.css";
import { CartContext } from "../context/cartcontext";


const Header = () => {
  const { cartItems, addToCart } = useState(CartContext);
  return (
    <>
      <nav className="navbar bg-body-tertiary fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand mx-3" href="#">
            <img
              src={logo1}
              className="img-fluif "
              style={{ width: "30px", marginLeft: "15%" }}
              alt=""
            />
            <em
              className="name-p1 "
              style={{ color: "#3fb495ff", fontSize: "15px" }}
            >
              NO
            </em>{" "}
            <em
              className="name-p2"
              style={{ color: "orange", fontSize: "15px" }}
            >
              UR
            </em>
          </a>
          <div className=" ms-auto mx-5 fs-4 ">
           
            <Link to="/cart">
             

              <i
                className="fa-solid fa-cart-shopping mx-2 position-relative cursor-pointer  "
                style={{ color: "#2e3231ff" }}
                onClick={() => addToCart(item)}
              >
                {" "}
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill "
                  style={{ fontSize: "9px", backgroundColor: "#3fb495ff" }}
                >
                  {cartItems ? cartItems.length : 0}
                </span>
              </i>
            </Link>

          
          </div>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar"
            style={{ outline: "none", border: "none" }}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="offcanvas offcanvas-end"
            tabIndex="-1"
            id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel"
          >
            <div
              className="offcanvas-header"
              style={{ color: "white", backgroundColor: "black" }}
            >
              <h5
                style={{ fontSize: "15px" }}
                className="offcanvas-title"
                id="offcanvasNavbarLabel"
              >
                Free shipping for standard order over $100
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
                style={{ backgroundColor: "#4ed8b3ff" }}
              ></button>
            </div>
            <div
              className="offcanvas-body"
              style={{ backgroundColor: "#238269ff" }}
            >
              <ul className="navbar-nav justify-content-end flex-grow-1 pe-1">
                <li className="nav-item" to="/">
                  <Link
                    className="nav-link text-dark text-decoration-none me-5 "
                    to="/"
                  >
                    Home
                  </Link>
                </li>

                <li className="nav-item" to="/About">
                  <Link className="nav-link  " to="/About">
                    About
                  </Link>
                </li>

                <li className="nav-item" to="/SHOP">
                  <Link className="nav-link" to="/Shop">
                    Shop
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      <div></div>
    </>
  );
};

export default Header;
