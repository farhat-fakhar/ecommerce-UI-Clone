import React from "react";
import styled from "styled-components";
import Breadcrumb from "../ProductListing/Breadcrumb";
import { Col, Row } from "react-bootstrap";
import CategoryFilter from "../ProductListing/Shop_Product_Fillter/CategoryFilter";
import PriceFilter from "../ProductListing/Shop_Product_Fillter/PriceFilter";
import RelatedProducts from "./RelatedProducts";
import ProductImage from "./ProductImage";
import ProductContent from "./ProductContent";

const ProductDetail = () => {
  const BreadcrumbItems = ["Shop", "Snacks"];
  return (
    <Wrapper>
      <Row className="mt-5 header">
        <Col lg={12} md={12} sm={12} className="ps-5">
          <Breadcrumb items={BreadcrumbItems} />
        </Col>
      </Row>
      <Row className="product-details my-3">
        <Col lg={9} md={8} sm={12} xml={12}>
         <div className="productDetail w-100 d-flex my-3">
          <div className="img w-50   py-2 me-4"><ProductImage/></div>
          <div className="content w-50   py-2"><ProductContent/></div>
         </div>
        <Col lg={12}   >
          <RelatedProducts />
        </Col>
        </Col>
        <Col lg={3} md={4} sm={12} xml={12}>
          <CategoryFilter />
          <PriceFilter />
        </Col>
        
      </Row>
    </Wrapper>
  );
};
const Wrapper = styled.div`
   .header {
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderColor};
  }
  .product-details {
    margin: 0 20px;
  }
`;
export default ProductDetail;
