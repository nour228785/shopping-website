import React from "react";
import { Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import pay1 from "../assets/images/icon-pay-01.png";
import pay2 from "../assets/images/icon-pay-02.png";
import pay3 from "../assets/images/icon-pay-03.png";
import pay4 from "../assets/images/icon-pay-04.png";
import pay5 from "../assets/images/icon-pay-05.png";
// Assuming you have a payment image in assets
import "../App.css"; // Assuming you have styles for the footer in App.css

const Footer = () => {
  return (
//      <>
// //  <div className="container-fluid">
// //   <div className="row ">
// //    <div className="col-lg-3 col-md-4 col-sm-6  mb-4 ">
// //     <div className="">
// //       <img src={img} className="img-fluid" alt={name} />
// //        <div className="">
     
// //             <h5 className="card-title">{name}</h5>
// //               <span className="icon">
// //                  <i class="fa-regular fa-heart"></i>
// //               </span>
                
// //                 <p className="card-text">{price}</p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </>
    <>
      <footer className="bg-dark text-white text-center py-5">
        <div className="container-fluid  my-5">
          <Row>
            <Col md={3} className="mb-3">
              <h5 >Categories</h5>
              <div>
                <p  className="footer-text">Women</p>
                <p  className="footer-text">Men</p>
                <p  className="footer-text">Shoes</p>
                <p  className="footer-text">Watches</p>
              </div>
            </Col>
            <Col md={3} className="mb-3">
              <h5 >Help</h5>
              <p  className="footer-text">Track Order</p>
              <p  className="footer-text">Returns</p>
              <p  className="footer-text">Shipping</p>
              <p  className="footer-text">FAQs</p>
            </Col>
            <Col md={3} className="mb-3">
              <h5>GET IN TOUCH</h5>
              <p >
                Any questions? Let us know in store at 8th floor, 379 Hudson St
                New York, NY 10018 or call us on <br /> (+1) 96 716 6879
              </p>
              <ul className="social d-flex justify-content-center list-unstyled fs-3">
                <li>
                  <a
                    href="https://www.facebook.com"
                    className="text-white px-2"
                  >
                    <i className="fab fa-facebook-f footer-text"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com"
                    className="text-white px-2"
                  >
                    <i className="fab fa-twitter footer-text"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pinterst.com"
                    className="text-white px-2"
                  >
                    <i className="fab fa-instagram footer-text"></i>
                  </a>
                </li>
              </ul>
            </Col>
            <Col md={3} className="mb-3">
              <h5>Newsletter</h5>
              <p>email@exmaple.com</p>
              <div className="line"></div>
              <button className="herobtn btn3 footerbtn fs-5">Subscribe</button>
            </Col>
          </Row>
          <Row>
            <Col md={12} className="text-center mt-4">
              <span>
                <a href="#">
                  <img src={pay1} alt="" />
                </a>
              </span>
              <span>
                <a href="#">
                  <img src={pay2} alt="" />
                </a>
              </span>
              <span>
                <a href="#">
                  <img src={pay3} alt="" />
                </a>
              </span>
              <span>
                <a href="#">
                  <img src={pay4} alt="" />
                </a>
              </span>
              <span>
                <a href="#">
                  <img src={pay5} alt="" />
                </a>
              </span>

              <p className="my-3">
                Copyright ©2025 All rights reserved 
                <span> <i className="fa-regular fa-heart"></i></span>Made with by Colorlib &
                distributed by ThemeWagon
              </p>
            </Col>
          </Row>
        </div>
      </footer>
    </>
  );
};

export default Footer;
