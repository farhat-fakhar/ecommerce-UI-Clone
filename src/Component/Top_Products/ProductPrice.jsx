import React from "react";
import styled from "styled-components";

const ProductPrice = () => {
  return (
    <Wrapper>
      <span>$28.85</span>
      <span className="ms-5 del">
        <del>$32.8</del>
      </span>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  span {
    font-size: 18px;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.greenColor};
  }
  .del {
    color: ${({ theme }) => theme.colors.menuColor};
  }
`;
export default ProductPrice;
