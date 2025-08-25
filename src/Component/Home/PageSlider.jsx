import React from "react";
import styled from "styled-components";
import Subscription from "./Subscription";

const PageSlider = ({ content }) => {
  const { h_1, h_2, p } = content;
  return (
    <Wrapper>
      <h1 className="">
        {h_1}
        <br />
        {h_2}
      </h1>
      <p class="mb-65">{p}</p>

      <Subscription />
    </Wrapper>
  );
};
const Wrapper = styled.div`
  h1 {
    font-size: 64px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textColor};
    margin-bottom: 40px;
  }
  p {
    font-size: 24px;
    margin-bottom: 40px;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.menuColor};
  }
`;
export default PageSlider;
