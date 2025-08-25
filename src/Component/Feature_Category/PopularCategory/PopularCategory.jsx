import React from "react";
import { Col, Row } from "react-bootstrap";
import styled from "styled-components";
import CategoryProduct from "./CategoryProduct";

const PopularCategory = () => {
  const first_Product = {
    h1: "Everyday Fresh &",
    h2: "Clean with Our",
    h3: "Products",
    name: "Shop Now",
    img: "/images/PopularCategory/banner-1.png",
  };
  const sec_Product = {
    h1: "Make your Breakfast",
    h2: "Healthy and Easy",

    name: "Shop Now",
    img: "/images/PopularCategory/banner-2.png",
  };
  const third_Product = {
    h1: "The best Organic",
    h2: "Products Online",

    name: "Shop Now",
    img: "/images/PopularCategory/banner-3.png",
  };
  return (
    <Wrapper>
      <Row>
        <Col lg={4} md={6} sm={12} className="  position-relative">
          <CategoryProduct data={first_Product} />
        </Col>
        <Col lg={4} md={6} sm={12} className=" position-relative">
          <CategoryProduct data={sec_Product} />
        </Col>
        <Col lg={4} md={6} sm={12} className="  position-relative">
          <CategoryProduct data={third_Product} />
        </Col>
      </Row>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  padding: 30px 20px;
  margin-top: 30px;
`;
export default PopularCategory;
