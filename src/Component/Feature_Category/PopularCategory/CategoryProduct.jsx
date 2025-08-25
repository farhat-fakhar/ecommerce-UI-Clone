import React from "react";
import { Image } from "react-bootstrap";
import styled from "styled-components";
import { FaArrowRight } from "react-icons/fa";
import CustomButton from "../../Top_Products/CustomButton";

const CategoryProduct = ({ data }) => {
  const { h1, h2, h3, name, img } = data;
  return (
    <Wrapper>
      <div className="product_img position-relative">
        <Image src={img} fluid />
      </div>
      <div className="content position-absolute">
        <h4>
          {h1} <br /> {h2} <br /> {h3}
        </h4>
 <CustomButton name={name} icon={<FaArrowRight />}/>
        
      </div>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  .content {
    top: 50%;
    left: 10%;
    transform: translateY(-50%);
     padding: 0 15px;
    h4 {
     
      &:hover {
        color: ${({ theme }) => theme.colors.greenColor};
        transform: translateY(-2px);
        transition: all 300ms linear 0s;
      }
    }
  }
`;
export default CategoryProduct;
