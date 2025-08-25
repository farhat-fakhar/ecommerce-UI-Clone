 

import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const CustomButton = ({ name, icon }) => {
  return (
    <Wrapper>
      <Link>
        <button className="custom-btn">
          {name}
          <span className="icon">{icon}</span>
        </button>
      </Link>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  .custom-btn {
    background-color: ${({ theme }) => theme.colors.greenColor};
    padding: 7px 8px 7px 12px;
    font-size: 14px;
    border-radius: 4px;
    color: white;
    font-weight: 700;
    border: 1px solid transparent;
    transition: all 300ms linear 0s;
    letter-spacing: 0.5px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;

    .icon {
      margin-left: 10px;
      transition: transform 300ms linear;
    }

    &:hover .icon {
      transform: translateX(2px);
    }

    &:hover {
      
      background-color: ${({ theme }) => theme.colors.yellowColor};
      transform: translateX(2px);

    }
  }
`;

export default CustomButton;

