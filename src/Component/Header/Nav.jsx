import React from "react";
import styled from "styled-components";
import Dropdown_Menu from "./Dropdown_Menu";
import Mega_Menu from "./Mega_Menu";
import { Col, Row } from "react-bootstrap";

const Nav = () => {
  const Deals = [
    "New Business",
    "Upsell",
    "Cross-Sell",
    "Renewal",
    "Healthcare",
  ];
  const Home = ["About Shop", "Contact Us", "Deals", "feedback"];
  const about = [
    "Location",
    "Our Story ",
    "Our Team",
    "Our Values",
    "FAQ ",
    "Contact Us",
  ];
  const Vendors = [
    "Supplier",
    "Contractor",
    "Service Provider",
    "Consultant",
    "Individual",
  ];
  return (
    <Wrapper>
      <Row>
        <Col lg={12}>
          <ul className="d-flex d-flex justify-content-between align-items-center">
            <li className="position-relative">
              <Dropdown_Menu id="deals" placeholder="Deals" data={Deals} />
            </li>
            <li className="position-relative">
              <Dropdown_Menu id="home" placeholder="Home" data={Home} />
            </li>
            <li className="position-relative">
              <Dropdown_Menu id="about" placeholder="About Shop" data={about} />
            </li>
            <li className="position-relative">
              <Dropdown_Menu
                id="Vendors"
                placeholder="About Shop"
                data={Vendors}
              />
            </li>

            <li className="position-static">
              <Mega_Menu id="mega-menu" placeholder="Mega Menu" />
            </li>
            <li>Contact</li>
          </ul>
        </Col>
      </Row>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  position: relative;
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    li {
      cursor: pointer;
      font-size: 16px;
      font-weight: 600;
      position: relative;
      color: ${({ theme }) => theme.colors.textColor};
      margin-right: 15px;
    }
  }
`;
export default Nav;
