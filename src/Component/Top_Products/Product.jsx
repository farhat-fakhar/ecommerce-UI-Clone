import React from "react";
import { Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import styled from "styled-components";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";

import CustomButton from "./CustomButton";
import ProductBadge from "./ProductBadge";
import ProductRating from "./ProductRating";
import ProductPrice from "./ProductPrice";
const Product = () => {
  return (
    <Wrapper>
      <div className=" product mb-3 d-flex justify-content-center align-items-center flex-column">
        <div className="product-img position-relative">
          <Image
            className="img"
            src="/images/TopProducts/product-1-1.jpg"
            fluid
          />

          <div className="content d-flex justify-content-around align-items-center position-absolute">
            <ProductBadge />
          </div>
          <div className="product-badge position-absolute">
            <span>Sale</span>
          </div>
        </div>
        <div className="product-content px-3">
          <div className="product-category mb-2">
            <span>Snack</span>
          </div>
          <h2 className="mb-2">
            Seeds of Change Organic Quinoa, Brown, & Red Rice
          </h2>
          <div className="product-rating d-flex mb-2">
            <ProductRating />
          </div>
          <span>
            By <Link className="cat-link">NestFood</Link>
          </span>
          <div className="product-card d-flex my-2 justify-content-between align-items-center">
            <div className="price d-flex justify-content-between align-items-center">
              <ProductPrice />
            </div>
          </div>
          <div className="my-3">
            <CustomButton name="Add to Card" icon={<AddShoppingCartIcon />} />
          </div>
        </div>
      </div>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  .product {
    border-radius: 15px;
    padding-bottom:15px;

    position: relative;
    border: 1px solid ${({ theme }) => theme.colors.borderColor};

    &:hover {
      .product-badge {
        background-color: ${({ theme }) => theme.colors.greenColor};
        color: ${({ theme }) => theme.colors.whiteColor};
        transition: all 0.3s ease;
      }
      .content {
        visibility: visible;
      }
      box-shadow: rgba(0, 0, 0, 0.16) 0px 1px 4px;
      transition: box-shadow 0.3s ease, transform 0.3s ease;

      .product-img {
        .img {
          transition: all 0.3s ease;
          transform: scale(0.9);
        }
      }

      .product-content {
        h2 {
          transform: translateY(-2px);
          color: ${({ theme }) => theme.colors.greenColor};
        }
      }
    }
  }
  .product-content {
    /* padding: 0 20px 20px 10px; */

    .product-category {
      span {
        color: ${({ theme }) => theme.colors.textColor};
        font-weight: 700;
        opacity: 0.8;
        font-size: 14px;
        cursor: pointer;
      }
    }
  }
  .content {
    width: 150px;
    height: 40px;
    transition: opacity 0.3s, visibility 0.3s,
      transform 0.3s cubic-bezier(0.71, 1.7, 0.77, 1.24);
    background-color: rgba(255, 255, 255, 0.9);
    box-shadow: rgba(0, 0, 0, 0.1) 0px 10px 15px -3px,
      rgba(0, 0, 0, 0.05) 0px 4px 6px -2px;
  }

  .cat-link {
    text-decoration: none;
    color: ${({ theme }) => theme.colors.greenColor};
    font-weight: 600;
  }
  .card-btn {
    padding: 6px 20px;
    border-radius: 4px;
    background-color: #def9ec;
    font-size: 14px;
    font-weight: 700;
    position: relative;
    cursor: pointer;
    color: ${({ theme }) => theme.colors.greenColor};
    &:hover {
      background-color: ${({ theme }) => theme.colors.greenColor};
      color: white;
      transition: all 0.2s linear !important;
    }
  }

  .content {
    top: 50%;
    left: 23%;
    transform: translateY(-50%);
    cursor: pointer;
    visibility: hidden;
  }

  .product-badge {
    top: 0;
    left: 0;
    border-radius: 15px 0px 20px;
    padding: 5px 20px 4px;
    background-color: ${({ theme }) => theme.colors.yellowColor};
    span {
      font-size: 12px;
      color: rgb(255, 255, 255);
    }
  }
`;
export default Product;
