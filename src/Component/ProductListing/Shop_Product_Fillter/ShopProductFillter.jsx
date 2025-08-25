import React from "react";
import { Col, Row } from "react-bootstrap";
import styled from "styled-components";
import CategoryFilter from "./CategoryFilter";
import SortByProduct from "./SortByProduct";
import SortByFeature from "./SortByFeature";
import PriceFilter from "./PriceFilter";
import Product from "../../Top_Products/Product";

const ShopProductFillter = () => {
  return (
    <Wrapper>
      <Row>
        <Col lg={3}>
          <CategoryFilter />
          <PriceFilter />
        </Col>
        <Col lg={9}>
          <Row className="d-flex justify-content-between align-items-center py-4">
            <Col lg={6}>
              <p>
                We found <span>29</span> items for you!
              </p>
            </Col>
            <Col lg={6} className="d-flex position-relative">
              <SortByProduct />
              <SortByFeature />
            </Col>
          </Row>
          <Row className="d-flex justify-content-between align-items-center py-2 mt-4">
            <Col lg={3}>
              <Product />
            </Col>
            <Col lg={3}>
              <Product />
            </Col>
            <Col lg={3}>
              <Product />
            </Col>

            <Col lg={3}>
              <Product />
            </Col>
            <Col lg={3}>
              <Product />
            </Col>
            <Col lg={3}>
              <Product />
            </Col>
           
            <Col lg={3}>
              <Product />
            </Col>
           
            <Col lg={3}>
              <Product />
            </Col>
          </Row>
        </Col>
      </Row>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  p {
    font-size: 1rem;
    font-weight: 400;
    line-height: 24px;
    margin-bottom: 5px;
    color: ${({ theme }) => theme.colors.menuColor};
    font-size: 18px;
    font-weight: 600;
    span {
      color: ${({ theme }) => theme.colors.greenColor};
    }
  }
`;
export default ShopProductFillter;
