import React from "react";
import { Image } from "react-bootstrap";
import styled from "styled-components";
import "react-inner-image-zoom/lib/InnerImageZoom/styles.min.css";
import InnerImageZoom from "react-inner-image-zoom";
 
const ProductImage = () => {
 
  return (
    <Wrapper>
      <div>
        <InnerImageZoom
          src="/images/TopProducts/product-1-1.jpg"
          zoomSrc="/images/TopProducts/product-1-1.jpg"
          zoomType="hover"
          fluid
        />
      </div>
      <div className="thumb-img d-flex my-3 justify-content-between">
         <div className="small-img">
          <Image
            className="img"
            src="/images/TopProducts/product-1-1.jpg"
            fluid
          />
        </div>
        <div className="small-img">
          <Image
            className="img"
            src="/images/TopProducts/product-1-1.jpg"
            fluid
          />
        </div>
        <div className="small-img">
          <Image
            className="img"
            src="/images/TopProducts/product-1-1.jpg"
            fluid
          />
        </div>
        <div className="small-img">
          <Image
            className="img"
            src="/images/TopProducts/product-1-1.jpg"
            fluid
          />
        </div>
      </div>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  .img {
    border-radius: 16px;
    border: 1px solid ${({ theme }) => theme.colors.borderColor};
  }
  .small-img {
    width: 20%;
    box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;

    .img {
      border-radius: 7px;
      background-color: ${({ theme }) => theme.colors.borderColor};
    }
  }
`;
export default ProductImage;
