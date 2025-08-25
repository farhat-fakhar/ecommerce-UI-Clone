import React from "react";
import styled from "styled-components";
import ProductRating from "../Top_Products/ProductRating";
import CartBtn from "./CartBtn";

const ProductContent = () => {
  return (
    <Wrapper>
      <div className="label">
        <span>Sale Off</span>
      </div>

      <div className="product_name my-3">
        <h2>Seeds of Change Organic Quinoa, Brown</h2>
      </div>
      <div className="reviews d-flex ">
        <ProductRating />
        <p>(32 reviews)</p>
      </div>
      <div className="price d-flex">
        <div className="product-price">
          <span>$38</span>
        </div>
        <div className="current-price d-flex flex-column justify-content-center align-items-center">
          <div className="savePrice m-0 p-0">26% Off</div>
          <div className="oldPrice">$52</div>
        </div>
      </div>
      <div className="discription">
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam rem
          officia, corrupti reiciendis minima nisi modi, quasi, odio minus
          dolore impedit fuga eum eligendi.
        </p>
      </div>
      <div className="size my-2">
        <strong>Size / Weight:</strong>
        <ul className="m-0 p-0">
          <li>50g</li>
          <li>60g</li>
          <li>70g</li>
          <li>80g</li>
          <li>100g</li>
        </ul>
      </div>
      <div className="carbtn">
        <CartBtn />
      </div>
      <div className="pi d-flex my-5 ">
        <div className="left">
          <ul className="m-0 p-0">
            <li>Type <span>Organic</span></li>
            <li>MFG: <span> Jun 4.2024</span></li>
            <li>LIFE: <span>70 days</span></li>
          
          </ul>
        </div>
        <div className="right">
          <ul className="m-0 p-0">
            <li>SKU:  <span>FWM15VKT</span></li>
            <li>Tags:  <span>Snack ,Brown, Organic</span></li>
            <li>Stock <span>8 Items In Stock</span></li>
          
          </ul>
        </div>
      </div>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  /* padding-left: 30px; */
  .label {
    margin: 15px 0;
    span {
      color: #f74b81;
      background: #fde0e9;
      font-family: "Quicksand", sans-serif;
      font-size: 14px;
      font-weight: 700;
      padding: 8px 12px;
      border-radius: 5px;
      margin-bottom: 20px;
    }
  }
  .product_name {
    h2 {
      font-size: 28px;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.headingColor};
    }
  }
  .reviews {
    p {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-left: 15px;
      font-size: 13px;
      color: ${({ theme }) => theme.colors.menuColor};
    }
  }
  .price {
    .product-price {
      font-size: 58px;
      font-weight: 900;
      color: ${({ theme }) => theme.colors.greenColor};
      margin-right: 20px;
    }
    .current-price {
      .savePrice {
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 6px;
        display: block;
        color: ${({ theme }) => theme.colors.yellowColor};
      }
      .oldPrice {
        color: ${({ theme }) => theme.colors.menuColor};

        font-size: 28px;
        font-weight: 700;
        display: block;
      }
    }
  }
  .discription {
    p {
      font-size: 1rem;
      font-weight: 400;
      line-height: 24px;
      margin-bottom: 5px;
      color: ${({ theme }) => theme.colors.menuColor};
    }
  }
  .size {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    strong {
      margin-right: 10px;
      font-weight: 700;
    }
    ul {
      list-style: none;
      display: flex;
      li {
        color: ${({ theme }) => theme.colors.menuColor};
        height: 32px;
        line-height: 32px;
        min-width: 40px;
        text-align: center;
        border-radius: 5px;
        padding: 0 9px;
        background: white;
        cursor: pointer;
        &:hover {
          background-color: ${({ theme }) => theme.colors.greenColor};
          color: white;
        }
      }
    }
  }
  .pi {
    .left{
      margin-right: 70px;
    }
    ul {
      
      list-style: none;
      li {
        font-size: 14px;
        font-weight: 600;
        padding: 3px 0;
        span{
          margin-left: 5px;
          color: ${({ theme }) => theme.colors.greenColor};
     
        }
      }
    }
  }
`;
export default ProductContent;
