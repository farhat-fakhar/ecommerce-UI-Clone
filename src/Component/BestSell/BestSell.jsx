import React from "react";
import Title from "../Feature_Category/Title";
import { Col, Image, Row } from "react-bootstrap";
import Product from "../Top_Products/Product";
import styled from "styled-components";
import CustomButton from "../Top_Products/CustomButton";
import Slider from "react-slick";
const BestSell = () => {
  const title = {
    heading: "Daily Best Sells",
    menu: ["Featured", "Popular", "New added"],
  };
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    fade: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
  };
  return (
    <Wrapper>
      <Title title={title} />
      <Row>
        <Col lg={2} md={4} sm={3} className="d-flex justify-content-center align-items-center position-relative">
            <Image src="/images/banner-4.png" fluid className="h-100" />
            <div className="content position-absolute">
                <CustomButton name="shop new" />
            </div>
        </Col>
        <Col lg={10} md={8} sm={9}>
        
        <Slider  {...settings}>
         {/* Slide 1 */}
         <Row className="d-flex">
              <Col lg={3} md={6} sm={6}><Product /></Col>
              <Col lg={3} md={6} sm={6}><Product /></Col>
              <Col lg={3} md={6} sm={6}><Product /></Col>
              <Col lg={3} md={6} sm={6}><Product /></Col>
            </Row>

            {/* Slide 2 */}
            <Row className="d-flex">
              <Col lg={3} md={6} sm={6}><Product /></Col>
              <Col lg={3} md={6} sm={6}><Product /></Col>
              <Col lg={3} md={6} sm={6}><Product /></Col>
              <Col lg={3} md={6} sm={6}><Product /></Col>
            </Row>
       
        
        {/* <Row>
        <Col lg={3} md={6} sm={6}><Product/></Col>
        <Col lg={3} md={6} sm={6}><Product/></Col>
        <Col lg={3} md={6} sm={6}><Product/></Col>
        <Col lg={3} md={6} sm={6}><Product/></Col>
        </Row> */}
        </Slider>
        
     
        </Col>
      </Row>
     
    </Wrapper>
  );
};
const Wrapper=styled.div`
padding-top: 50px;
padding-left:15px;
.slick-arrow{
    position: absolute;
    top: -45px;
    right: 20px;
}
.slick-next {
    right: 20px;
  }
  .slick-prev {
    left: inherit;
    right: 80px;
  }
`
export default BestSell;
