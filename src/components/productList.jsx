import React from "react";
import {Col, Row}from "react-bootstrap"
import ProuductCard from "./prouductcard";

const ProductList = ({ products}) => {
  return (
    <>
    <Row>
        {products.map((product)=>{
         <Col >
            <ProuductCard key={product.id}  product = {product} />
         </Col>
        })}
    </Row>

    </>
  );
};

export default ProductList;
