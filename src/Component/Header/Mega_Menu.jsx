import React from "react";
import styled from "styled-components";
import { Col, Container, Image, Row } from "react-bootstrap";
import ExpandMoreSharpIcon from "@mui/icons-material/ExpandMoreSharp";
import ExpandLessSharpIcon from "@mui/icons-material/ExpandLessSharp";
import { DataContext } from "../Dropdown_Context/Context";

const Mega_Menu = ({ id, placeholder }) => {
  const { openDropdown, toggleDropdown, handleItemClick } = DataContext();
  const setOpenMenu = openDropdown === id;
  return (
    <Wrapper>
      <span onClick={() => toggleDropdown(id)}>
        {" "}
        {placeholder}{" "}
        {setOpenMenu ? (
          <ExpandLessSharpIcon className="icon" />
        ) : (
          <ExpandMoreSharpIcon className="icon" />
        )}
      </span>
      {setOpenMenu && (
        <div className="dropdown">
          <Row>
            <Col lg={12} md={12}>
              <Row className=" ">
                <Col lg={2} md={2} onClick={handleItemClick}>
                  <p>Fruit & Vegetables</p>
                  <ul>
                    <li>Meat & Poultry</li>
                    <li>Fresh Vegetables</li>
                    <li>Herbs & Seasonings</li>
                    <li>Cuts & Sprouts</li>
                    <li>Cuts & Sprouts</li>
                    <li>Exotic Fruits & Veggies</li>
                  </ul>
                </Col>
                <Col lg={3} md={3} className="  ps-5" onClick={handleItemClick}>
                  <p>Breakfast & Dairy</p>
                  <ul>
                    <li>Milk & Flavoured Milk</li>
                    <li>Butter and Margarine</li>
                    <li>Eggs Substitutes</li>
                    <li>Marmalades</li>
                    <li>Sour Cream</li>
                    <li>Cheese</li>
                  </ul>
                </Col>
                <Col lg={3} md={3} className=" " onClick={handleItemClick}>
                  <p>Meat & Seafood</p>
                  <ul>
                    <li>Breakfast Sausage</li>
                    <li>Dinner Sausage</li>
                    <li>Chicken</li>
                    <li>Sliced Deli Meat</li>
                    <li>Wild Caught Fillets</li>
                    <li>Crab and Shellfish</li>
                  </ul>
                </Col>
                <Col
                  lg={4}
                  md={4}
                  className="position-relative  d-flex justify-content-center align-items-center"
                  onClick={handleItemClick}
                >
                  <div className="banner-img position-relative">
                    <Image src="/images/banner-menu.png" fluid />
                  </div>
                  <div className=" d-flex flex-column banner-content position-absolute">
                    <h4>Hot deals</h4>
                    <h3>
                      Don't
                      <br />
                      Trending
                    </h3>
                    <p>Save to 50%</p>
                    <button className="menu_btn">Shop now</button>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>
      )}
    </Wrapper>
  );
};
const Wrapper = styled.div`
  .dropdown {
    position: absolute;
    top: 195%;
    padding: 35px 25px 35px 35px;
    transition: all 0.25s ease 0s;
    border-radius: 0 0 10px 10px;
    z-index: 99;
    border: 1px solid #ececec;
    box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.05);
    right: -278px;
    background-color: white;
    width: 210%;
 
}
  p {
    font-size: 19px;
    font-weight: 700;
    cursor: pointer;
    color: ${({ theme }) => theme.colors.greenColor};
    &:hover {
      color: ${({ theme }) => theme.colors.yellowColor};
      transition: all 0.3s ease 0s;
    }
  }
  ul {
    list-style: none;
    li {
      margin-bottom: 11px;
      padding-right: 10px;
      position: relative;
      font-size: 15px;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.menuColor};
      &:hover {
        color: ${({ theme }) => theme.colors.greenColor};
        transition: all ease 0.4s;
      }
    }
  }
  .banner-content {
    top: 32px;
    left: 30px;
    p {
      color: ${({ theme }) => theme.colors.whiteColor} !important;
      background-color: ${({ theme }) => theme.colors.greenColor} !important;
      padding: 2px 9px;
    }
    h3 {
      font-weight: 700;
    }
  }
  .menu_btn {
    border-radius: 10px;
    background-color: ${({ theme }) => theme.colors.yellowColor};

    &:hover {
    }
  }
  .icon {
    font-size: 18px;
    font-weight: 800;
  }
`;
export default Mega_Menu;
