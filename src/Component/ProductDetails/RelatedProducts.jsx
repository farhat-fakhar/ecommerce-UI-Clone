import React from "react";
import { Col, Row } from "react-bootstrap";
import styled from "styled-components";
import Product from "../Top_Products/Product";
const RelatedProducts = () => {
  return (
    <Wrapper>
      <Row>
        <Col lg={3} md={6} sm={6}>
          <Product />
        </Col>
        <Col lg={3} md={6} sm={6}>
          <Product />
        </Col>
        <Col lg={3} md={6} sm={6}>
          <Product />
        </Col>
        <Col lg={3} md={6} sm={6}>
          <Product />
        </Col>
      </Row>
    </Wrapper>
  );
};
const Wrapper = styled.div``;
export default RelatedProducts;
