import React from "react";
import styled from "styled-components";
import Title from "../Feature_Category/Title";
import Product from "./Product";
import { Col, Row } from "react-bootstrap";

const TopProducts = () => {
  const title = {
    heading: "Popular Products",
    menu: [
      "All",
      "Milks & Diaries",
      "Coffes & Teas",
      "Pet Foods",
      "Meats",
      "Vegitables",
      "Fruits",
    ],
  };
  return (
    <Wrapper>
      <Row>
        <Col lg={12}>
          <Title title={title} />
        </Col>
      </Row>
      <Row>
      <Col lg={3}> <Product  /></Col>
      <Col lg={3}> <Product /></Col>
      <Col lg={3}> <Product /></Col>
      <Col lg={3}> <Product /></Col>
       
      </Row>
    </Wrapper>
  );
};
const Wrapper = styled.div``;
export default TopProducts;
