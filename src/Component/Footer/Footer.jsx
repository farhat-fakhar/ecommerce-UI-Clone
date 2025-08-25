import React from "react";
import { Col, Image, Row } from "react-bootstrap";
import styled from "styled-components";
import { FooterData } from "./FooterAPI"; // Ensure the path is correct
import { Link } from "react-router-dom";
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneInTalkOutlinedIcon from '@mui/icons-material/PhoneInTalkOutlined';
import MarkunreadOutlinedIcon from '@mui/icons-material/MarkunreadOutlined';
import AccessAlarmOutlinedIcon from '@mui/icons-material/AccessAlarmOutlined';
const Footer = () => {
  return (
    <Wrapper>
      <Row>
        <Col lg={4} >
          <Image src="/images/Logo.webp" fluid />
          <p>Awesome grocery store website template</p>
          <ul className="p-0 m-0">
            <li><LocationOnOutlinedIcon className="icon"/>
              <span> Address:</span> 5171 W Campbell Ave undefined Kent, Utah
              53127 United States
            </li>
            <li><PhoneInTalkOutlinedIcon className="icon"/>
              <span>Call Us:</span>(+91) - 540-025-124553
            </li>
            <li><MarkunreadOutlinedIcon className="icon"/>
              <span>Email:</span>sale@Nest.com
            </li>
            <li><AccessAlarmOutlinedIcon className="icon"/>
              <span>Hours:</span>10:00 - 18:00, Mon - Sat
            </li>
          </ul>
        </Col>
        {FooterData.map((section, index) => (
          <Col lg={2} key={index} className=" list">
            <h2>{section.heading}</h2>
            <ul className="p-0 m-0">
              {section.menu.map((item, i) => (
                <Link style={{ textDecoration: "none" }}>
                  
                  <li key={i}>{item}</li>
                </Link>
              ))}
            </ul>
          </Col>
        ))}
      </Row>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  padding: 20px;
  margin-top: 40px;
  .list {
    h2 {
      margin: 15px 0 20px 0;
      font-size: 23px;
    }
    
  }
  ul {
      list-style: none;
      li {
        color: ${({ theme }) => theme.colors.textColor};
        font-size: 15px;
        display: block;
        margin: 0 0 10px;
        font-weight: 600;
        transition-duration: 0.3s;
        span{
         font-weight: 700;
         font-size: 17px;
         margin-right: 5px;}
        .icon{
            margin-right: 10px;
            color: ${({ theme }) => theme.colors.greenColor};

        }
        &:hover {
          transition: all 0.3s;
          transform: translateX(2px);
          color: ${({ theme }) => theme.colors.greenColor};
        }
      }
    }
    p{
        font-size:18px;
        font-weight:600;
        color: ${({ theme }) => theme.colors.textColor};
        opacity: 0.8;
        margin:15px 0px 20px 0;
    }
`;

export default Footer;
