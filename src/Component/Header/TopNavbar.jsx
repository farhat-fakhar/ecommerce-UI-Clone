import React, { useEffect, useRef } from "react";
import { Row, Col, Image } from "react-bootstrap";
import { styled } from "styled-components";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import { IoIosGitCompare } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa";
import { GoPersonAdd } from "react-icons/go";
import { IoCartOutline } from "react-icons/io5";
import Nav_Category from "./Nav_Category";
import Account from "./Account";
import { NavLink } from "react-router-dom";

const TopNavbar = () => {
  const category = [
    "Milks and Dairies",
    "Wines & Alcohol ",
    "Clothing & Beauty",
    "Pet Foods & Toy",
    "Fast food",
    "Baking material",
    "Vegetables",
    "Fresh Seafood",
    "Noodles & Rice",
    "Ice cream",
  ];

  return (
    <Wrapper>
      <Row>
        <Col
          lg={2}
          md={2}
          className="logo  d-flex justify-content-center align-items-center"
        >
          <NavLink to="/">
            <Image src="/images/logo.webp" fluid />
          </NavLink>
        </Col>
        <Col
          lg={5}
          md={5}
          className="   d-flex justify-content-center align-items-center"
        >
          <div className="header_search   w-100 d-flex">
            <div className="position-relative category d-flex justify-content-center align-items-center ">
              <Nav_Category
                data={category}
                id="category"
                placeholder="All Categories"
              />
            </div>
            <div className=" input  position-relative">
              <input type="text" name="text" placeholder="Search for item" />
              <SearchOutlinedIcon className="search-icon position-absolute" />
            </div>
          </div>
        </Col>
        <Col
          lg={5}
          md={5}
          className="  d-flex justify-content-center align-items-center"
        >
          <div className="nav_right">
            <ul className="d-flex justify-content-between align-items-center   p-0 m-0">
              <li>
                <IoIosGitCompare className="icons" />
                <span>Compare</span>
              </li>
              <li>
                <FaRegHeart className="icons" />
                <span>Wishlist</span>
              </li>
              <li>
                <IoCartOutline className="icons" />
                <span>Cart</span>
              </li>
              <li className="position-relative d-flex">
                <GoPersonAdd className="icons" />
                <Account id="account" />
              </li>
            </ul>
          </div>
        </Col>
      </Row>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderColor};
  padding: 20px 10px;
  position: sticky;
  top: 0;
  left: 0;
  z-index: 1;
  background-color: white;
  .logo {
    cursor: pointer;
  }
  .header_search {
    border: 1px solid ${({ theme }) => theme.colors.greenColor};
  }
  .category {
    width: 40%;
  }
  .input {
    width: 60%;

    input {
      width: 100%;
      border-width: 0px;
      border-radius: 0 5px 5px 0;
      background-color: transparent;
      border: none;
      padding-left: 0;
      height: 50px;
      line-height: 50px;
      font-size: 16px;
      outline: none;
    }
    .search-icon {
      top: 13px;
      right: 20px;
      opacity: 0.7;
    }
  }
  ul {
    list-style-type: none;
    li {
      cursor: pointer;
      font-size: 15px;
      margin: 5px 0 0 4px;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.textColor};
      &:hover {
        color: ${({ theme }) => theme.colors.greenColor};
        transition: all ease 0.4s;
      }
      span {
        padding-right: 12px;
      }
      .icons {
        font-size: 19px;
        margin-right: 10px;
      }
    }
  }
`;
export default TopNavbar;
