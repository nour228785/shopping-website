import React from "react";
import { Carousel } from "react-bootstrap";
import slide1 from "../assets/images/slide1.jpg";
import slide2 from "../assets/images/slide2.jpg"
import slide3 from "../assets/images/slide3.jpg"


const Hero = () => {
  return (
    <>
    
        <Carousel indicators={false}  interval={ 3000}        >
          <Carousel.Item>
            <div
              className=" d-flex justify-content-start align-items-center"
              style={{
                backgroundImage: `url(${slide1})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "noRepeat",
                height: "100vh",
                width: "100%",
              }}
            >
              <div  style={{marginLeft:"10%"}}>
                <h1 className="text1" >Women Collection 2025 </h1>
                <h1 className="highlight-text1 " style={{fontSize:'60px',fontWeight:"750"}}>NEW SEASON </h1>
                <button className="herobtn btn1">SHOP NOW</button>
              </div>
            </div>
          </Carousel.Item>

           <Carousel.Item>
            <div
              className=" d-flex justify-content-start align-items-center"
              style={{
                backgroundImage: `url(${slide2})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "noRepeat",
                height: "100vh",
                width: "100%",
              }}
            >
              <div   style={{marginLeft:"10%"}}>
                <h1 className="text2">Men  New-Season  </h1>
                <h1  className="highlight-text2 " style={{fontSize:'60px' ,fontWeight:"750"}}>JACKETS & COATS </h1>
                <button className="herobtn btn2">SHOP NOW</button>
              </div>
            </div>
          </Carousel.Item>

           <Carousel.Item>
            <div
              className=" d-flex  justify-content-start align-items-center"
              style={{
                backgroundImage: `url(${slide3})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "noRepeat",
                height: "100vh",
                width: "100%",
              }}
            >
              <div   style={{marginLeft:"10%"}}>
                <h1  className="text3 ">Men Collection 2025 </h1>
                <h1 className="highlight-text3 " style={{fontSize:'60px',fontWeight:"750"}}>NEW AARIVALS </h1>
                <button className="herobtn btn3">SHOP NOW</button>
              </div>
            </div>
          </Carousel.Item>
        </Carousel>
     
    </>
  );
};

export default Hero;
