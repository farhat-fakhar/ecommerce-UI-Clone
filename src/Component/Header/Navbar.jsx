import React from "react";
import { Col, Row, Button } from "react-bootstrap";
import styled from "styled-components";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import GridViewIcon from "@mui/icons-material/GridView";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";
import Nav from "../Header/Nav";
const Navbar = () => {
  return (
    <Wrapper>
      <Row>
        <Col
          lg={3}
          md={3}
          className="  d-flex justify-content-center align-items-center"
        >
          <Button>
            <GridViewIcon />
            <span>Browse All Categories </span>
            <ExpandMoreIcon />
          </Button>
        </Col>
        <Col
          lg={7}
          md={7}
          className="  d-flex justify-content-center align-items-center"
        >
          <Nav />
        </Col>
        <Col
          lg={2}
          md={2}
          className="  d-flex justify-content-center align-items-center"
        >
          <HeadsetMicIcon className="icon fs-2" />
          <div className="phone ms-2">
            <p>1900 - 888</p>
            <span>24/7 Support Center</span>
          </div>
        </Col>
      </Row>
    </Wrapper>
  );
};
const Wrapper = styled.div`
position: sticky;
   top: 73px;
  left: 0;
  z-index: 1;
  background-color: white;  
  padding: 10px 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderColor};
  Button {
    border: none;
    outline: none;
    border-radius: 5px;
    padding: 8px 10px;
    font-size: 15px;
    font-weight: 600;
    background-color: ${({ theme }) => theme.colors.greenColor};
    color: white;
    &:hover {
      background-color: #028369;
      transition: all 0.3s ease 0s;
    }
    span {
      margin: 0 7px;
    }
  }
  .phone {
    cursor: pointer;
    p {
      color: ${({ theme }) => theme.colors.greenColor};
      font-size: 20px;
      font-weight: 600;
      display: block;
      padding: 0;
      margin: 0;
    }
    span {
      padding: 0;
      font-weight: 600;
      font-size: 12px;
    }
  }
`;
export default Navbar;
