import React from "react";
import { Col,   Row } from "react-bootstrap";
import styled from "styled-components";
import Breadcrumb from "./Breadcrumb";
import TagsList from "./Tags-list";

const Listing_header = () => {
  const BreadcrumbItems=[
    "Shop", "Snacks"
  ]
  return (
    <Wrapper>
      <div className="mx-20">
        <Row className="archive-header">
          <Col lg={4}>
          <h1>Snack</h1>
          <Breadcrumb items={BreadcrumbItems}/>
          </Col>
          <Col lg={8} className=" d-flex justify-content-center align-items-center">
            <TagsList/>
          </Col>
        </Row>
      </div>
    </Wrapper>
  );
};
const Wrapper = styled.div`
margin: 50px 30px 30px 30px;
  .archive-header {
    background-image: url("/images/banner-10.png");
    border-radius: 20px;
    padding: 70px 80px;
    background-size: cover;
  }
  h1{
    color: ${({theme})=>theme.colors.headingColor};
    font-weight: 700;
    margin-bottom: 20px;
  }
`;
export default Listing_header;
