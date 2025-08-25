import React from "react";
import styled from "styled-components";
import { Category_data } from "../Dropdown_Context/CustomAPI";
import Title from "./Title";
import Slider from "react-slick";
import PopularCategory from "./PopularCategory/PopularCategory";

const Feature_category = () => {
  const title = {
    heading: "Featured Categories",
    menu: ["Cake & Milk", "Coffes & Teas", "Pet Foods", "Vegetables"],
  };

  var settings = {
    dots: true,
    infinite: true,

    slidesToShow: 8,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: true,
    autoplaySpeed: 3000,
    //  speed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 6,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <Wrapper>
      <Title title={title} />
      <div className="slider-container">
        <Slider {...settings}>
          {Category_data.map((newElem, index) => {
            return (
              <>
                <div
                  key={index}
                  style={{ backgroundColor: newElem.bgColor }}
                  className="product d-flex justify-content-center align-items-center flex-column m-2 py-3"
                >
                  <img src={newElem.img} alt="" />
                  <p>{newElem.itemName}</p>
                  <span>{newElem.itemNo}</span>
                </div>
              </>
            );
          })}
        </Slider>
        <PopularCategory />
      </div>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  p {
    font-size: 16px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.headingColor};
    margin: 0;
    padding: 0;
    &:hover {
      color: ${({ theme }) => theme.colors.greenColor};
      transition: all 0.3s ease linear;
    }
  }
  .slick-next {
    top: -50px;
    right: 20px;
  }
  .slick-prev {
    left: inherit;
    top: -50px;
    right: 70px;
  }
  .product {
    border: 2px solid #f4f6fa;
    border-radius: 10px;
    &:hover {
      box-shadow: rgba(0, 0, 0, 0.05) 0px 6px 24px 0px,
        rgba(0, 0, 0, 0.08) 0px 0px 0px 1px;
      img {
        transform: scale(1.1);
      }
    }
  }
`;
export default Feature_category;
