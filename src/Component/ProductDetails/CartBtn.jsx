import React from "react";
import styled from "styled-components";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CustomButton from "../Top_Products/CustomButton";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import ProductBadge from "../Top_Products/ProductBadge";
const CartBtn = () => {
  return (
    <Wrapper>
      <div className="cart d-flex justify-content-start align-items-center my-4">
        <div className="detail-qty d-flex justify-content-center align-items-center">
          <span>1</span>
          <div className="arrow d-flex flex-column ms-4 p-0">
            <ExpandLessIcon className="icons" />
            <ExpandMoreIcon className="icons" />
          </div>
        </div>
        <CustomButton name="Add to cart" icon={<AddShoppingCartIcon />} />
        <ProductBadge  />
      </div>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  .cart {
    .detail-qty {
      margin-right:  15px;
      background: white;
      border: 1px solid ${({ theme }) => theme.colors.greenColor};
      font-size: 14px;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.greenColor};
      border-radius: 3px;
      padding: 5px 15px;
      position: relative;
    }
    .arrow {
      .icons {
        font-size: 14px;
      }
    }
  }
`;
export default CartBtn;
