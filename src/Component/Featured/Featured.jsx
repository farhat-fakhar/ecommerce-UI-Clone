import React from "react";
import { Col, Image, Row } from "react-bootstrap";
import styled from "styled-components";
import { FeatureData } from "./FeatureAPI";
const Featured = () => {
  return (
    <Wrapper>
      <Row>
        {FeatureData.map((newElem, index) => {
          return (
            <Col
              lg={2}
              key={index}
              className="item d-flex justify-content-around align-items-center "
            >
              <div className="content d-flex">
                <div className="img d-flex justify-content-center align-items-center  p-2">
                  <Image src={newElem.img} fluid />
                </div>
                <div className=" p-2 details d-flex flex-column justify-content-center align-items-center">
                  <p>{newElem.name}</p>
                  <span>{newElem.subTitle}</span>
                </div>
              </div>
            </Col>
          );
        })}
      </Row>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  margin: 30px 0;
  padding: 0 20px;
 
  p {
    padding: 0;
    margin: 0;
    color: #242424;
    font-size: 17px;
    font-weight: 600;
    margin-bottom: 5px;
  }
  span {
    padding: 0;
    margin: 0;
    /* color: #adadad; */
    font-size: 14px;
    font-weight: 400;
    line-height: 24px;
    margin-bottom: 5px;
    color: #7e7e7e;
  }
  .content {
    background-color: #f4f6fa;
    height: 120px;
    cursor: pointer;
    border : 1px solid ${({theme})=>theme.colors.borderColor};
    border-radius: 7px;
  }
  .item {
    &:hover {
        p{
            color:${({theme})=>theme.colors.greenColor}
        }
      .img {
        transform: translateY(-5px);
        transition: all 0.3s ease-out ;

      }
    }
  }
`;
export default Featured;
