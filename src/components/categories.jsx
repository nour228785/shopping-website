import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import category1 from '../assets/images/category1.jpg'
import category2 from '../assets/images/category2.jpg'
import category3 from '../assets/images/category3.jpg'


const Categories = () => {
    return (
        <>
            <Container className="my-5 ">
                <h2 className="text-center mb-4">Categories</h2>
                <Row className="  d-flex justify-content-center align-items-center gap-5">
                    <Col md={3} className="mb-4">
                        <div className="banner d-flex justify-content-around align-items-center border flex-wrap">
                          <div>
                              <h2>women </h2>
                              <h6>spring 2025</h6>
                          </div>
                           <img className='img-fluid' src={category1} alt="" />
                            <div className="hidden-text">Shop Now</div>
                        </div>
                    </Col>
                    <Col md={3} className="mb-4">
                        <div className=" banner d-flex justify-content-around align-items-center border flex-wrap">
                             <div>
                              <h2 >Men </h2>
                              <h6>spring 2025</h6>
                          </div>
                           <img className='img-fluid' src={category2} alt="" />
                            <div className="hidden-text">Shop Now</div>
                        </div>
                    </Col>
                    <Col md={3} className="mb-4">
                      <div className="banner d-flex justify-content-around align-items-center border flex-wrap">
                          <div>
                              <h2 >Accesories </h2>
                              <h6>New Trend</h6>
                          </div>
                           <img className='img-fluid' src={category3} alt="" />
                           <div className="hidden-text">Shop Now</div>
                       
                        </div>
                    </Col>
                </Row>
            </Container>
            
        </>
    );
}

export default Categories;
