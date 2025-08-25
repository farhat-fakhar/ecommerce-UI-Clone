import React from "react";
import styled from "styled-components";
import { IoIosGitCompare } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import ToolTip from "./ToolTip";
const ProductBadge = () => {
  return (
    <Wrapper>
      <span className="heart">
        <ToolTip icon={<FaRegHeart className="icons" />} title="Wishlist" />
      </span>
      <span className="compare">
        <ToolTip icon={<IoIosGitCompare className="icons" />} title="Compare" />
      </span>
      <span>
        <ToolTip
          icon={<IoCartOutline className="icons" />}
          title="Add to Cart"
        />
      </span>
    </Wrapper>
  );
};
const Wrapper = styled.div`

  .icons {
    font-size: 22px;
    color: ${({ theme }) => theme.colors.greenColor};
    &:hover {
      color: ${({ theme }) => theme.colors.yellowColor};
      transform: translateY(-4px);
      transition: all 0.2s ease;
    }
  }
  .heart,
  .compare {
    border-right: 1px solid ${({ theme }) => theme.colors.greenColor};
    padding-right: 10px;
  }`;
export default ProductBadge;
