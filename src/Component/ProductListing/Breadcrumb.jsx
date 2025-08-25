import React from "react";
import styled from "styled-components";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import { IoIosArrowForward } from "react-icons/io";

const Breadcrumb = ({ items }) => {
  return (
    <Wrapper>
      <div className="breadcrumb">
        <ul className="m-0 p-0 d-flex">
          <li>
            <HomeRoundedIcon className="home me-2 fs-4" />
            Home
            {items.length > 0 && (
              <IoIosArrowForward className="icon ms-2" />
            )}
          </li>
          {items.map((item, index) => (
            <li key={index}>
              {item}
              {index < items.length - 1 && (
                <IoIosArrowForward className="icon ms-2" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  ul {
    list-style: none;
    li {
      margin-right: 10px;
      font-size: 14px;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.headingColor};
    }
  }
  .home {
    color: ${({ theme }) => theme.colors.greenColor};
  }
`;

export default Breadcrumb;
