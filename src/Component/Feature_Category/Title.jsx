import React from "react";
import { Col, Row } from "react-bootstrap";
import styled from "styled-components";

const Title = ({title}) => {
  const {heading }=title
  return (
    <Wrapper>
      <Row>
        <Col lg={4} className="heading">
          <h3> {heading}</h3>
        </Col>
        <Col lg={8} className="heading_menu pt-2">
          <ul className="d-flex ">
            {title.menu.map((newElem, index)=>
              <li key={index}>{newElem}</li>
            )}
          </ul>
        </Col>
      </Row>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  padding: 25px 30px;
  .heading {
    h3 {
      font-weight: 700;
      font-size: 32px;
      margin-right: 30px;
      color: ${({ theme }) => theme.colors.headingColor};
    }
  }
  .heading_menu {
    ul {
      list-style: none;

      margin: 0;
      padding: 0;
      li {
        padding: 0 10px;
        font-weight: 600;
        font-size: 16px;
        margin-right: 10px;
        cursor: pointer;
        color: ${({ theme }) => theme.colors.headingColor};
        &:hover{
          color: ${({ theme }) => theme.colors.greenColor};
          transition: all linear 0.3s;
          transform: translateY(-2px)
        }
      }
    }
  }
`;
export default Title;
