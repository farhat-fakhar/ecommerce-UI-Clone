import React from "react";
import { Col, Image, Row } from "react-bootstrap";
import styled from "styled-components";
import Slider from "react-slick";
import PageSlider from "./PageSlider";
const Hero = () => {
  const first_slider = {
    h_1: " Fresh Vegetables",
    h_2: " Big discount",
    p: "Save up to 50% off on your first order",
  };
  const second_slider = {
    h_1: "  Don’t miss amazing",
    h_2: " grocery deals",
    p: "Sign up for the daily newsletter",
  };
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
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
      <Row>
        <Col lg={12} className=" main  ">
          <Slider {...settings}>
            <div className="first_slide position-relative  ">
              <Image
                className="slider-img  "
                src="/images/slider-1.png"
                fluid
              />
              <div className="first_slide-content position-absolute  ">
                <PageSlider content={first_slider} />
              </div>
            </div>

            <div className="sec-slide position-relative ">
              <Image
                className="slider-img border-0"
                src="/images/slider-2.png"
                fluid
              />
              <div className="sec-slider-content position-absolute ">
                <PageSlider content={second_slider} />
              </div>
            </div>
          </Slider>
        </Col>
      </Row>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  position: relative;
  padding: 20px 15px;
  .sec-slider-content,
  .first_slide-content {
    top: 50%;
    left: 6%;
    transform: translateY(-50%);
  }

  .slider-img {
    border-radius: 20px;
  }

  
`;
export default Hero;
