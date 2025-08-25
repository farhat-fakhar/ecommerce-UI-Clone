import React from "react";
import { Image } from "react-bootstrap";
import styled from "styled-components";

const CategoryFilter = () => {
  return (
    <Wrapper>
      <div className="title ">
        <h2>Category</h2>
      </div>
      <ul className="m-0 p-0">
        <li>
          <div className="shop d-flex">
            <div className="img">
              <Image src="/images/icons/icon-1.svg" fluid />
            </div>
            <div>Milks & Dairies</div>
          </div>
          <div className="count">
            <span>8</span>
          </div>
        </li>
        <li>
          <div className="shop d-flex">
            <div className="img">
              <Image src="/images/icons/icon-2.svg" fluid />
            </div>
            <div>Clothing</div>
          </div>
          <div className="count">
            <span>4</span>
          </div>
        </li>
        <li>
          <div className="shop d-flex">
            <div className="img">
              <Image src="/images/icons/icon-3.svg" fluid />
            </div>
            <div>Pet Foods</div>
          </div>
          <div className="count">
            <span>4</span>
          </div>
        </li>
        <li>
          <div className="shop d-flex">
            <div className="img">
              <Image src="/images/icons/icon-4.svg" fluid />
            </div>
            <div>Backing Material</div>
          </div>
          <div className="count">
            <span>4</span>
          </div>
        </li>
        <li>
          <div className="shop d-flex">
            <div className="img">
              <Image src="/images/icons/icon-5.svg" fluid />
            </div>
            <div>Fresh Fruits</div>
          </div>
          <div className="count">
            <span>4</span>
          </div>
        </li>
      </ul>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  position: relative;
  padding: 30px;
  border: 1px solid #ececec;
  border-radius: 15px;
  box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.05);
  .title {
    margin-bottom: 15px;
  }
  h2 {
    position: relative;
    border-bottom: 1px solid #ececec;
    padding: 10px 10px 10px 0;
    font-size: 24px;
    &::after {
      content: "";
      width: 150px;
      height: 2px;
      position: absolute;
      bottom: 0;
      left: 0;
      background-color: #bce3c9;
    }
  }
  ul {
    list-style: none;
    li {
      display: flex;
      align-items: center;
  
      border-radius: 5px;
      border: 1px solid #b8e5d0;
      padding: 9px 18px;
      margin: 0 0 15px 0;
      justify-content: space-between;
      transition: 0.3s;
      font-size: 16px;
      font-weight: 700;
      &:hover {
        box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.05);
      }
      .img {
        max-width: 30px;
        margin-right: 15px;
      }
      span {
        display: inline-block;
        background-color: #bce3c9;
        width: 24px;
        height: 24px;
        line-height: 24px;
        text-align: center;
        border-radius: 20px;
        margin-left: 5px;
        font-size: 12px;
        color: #253d4e;
      }
    }
  }
`;
export default CategoryFilter;
