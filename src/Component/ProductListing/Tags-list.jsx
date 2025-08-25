import React from "react";
import styled from "styled-components";
import CloseIcon from "@mui/icons-material/Close";
const Tagslist = () => {
  return (
    <Wrapper>
      <ul className="m-0 p-0 d-flex ">
        <li>
          <CloseIcon className="icon" />
          Cabbage
        </li>
        <li>
          <CloseIcon className="icon" />
          Broccoli
        </li>
        <li>
          <CloseIcon className="icon" />
          Artichoke
        </li>
        <li>
          <CloseIcon className="icon" />
          Celery
        </li>
        <li>
          <CloseIcon className="icon" />
          Spinach
        </li>
      </ul>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  ul {
    list-style: none;
    li {
      background-color: #fff;
      display: inline-block;
      border-radius: 30px;
      box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.05);
      padding: 7px 15px;
      border: 1px solid ${({ theme }) => theme.colors.borderColor};
      font-size: 16px;
      font-weight: 600;
      width: auto;
      margin: 0 10px;
    }
  }
  .icon {
    margin-right: 5px;
    font-size: 14px !important;
  }
`;
export default Tagslist;
