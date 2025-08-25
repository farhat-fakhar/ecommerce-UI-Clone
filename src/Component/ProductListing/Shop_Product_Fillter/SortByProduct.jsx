import React from "react";
import styled from "styled-components";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
const SortByProduct = () => {
  return (
    <Wrapper>
      <div className="sort-by-cover">
        <div className="sort-by">
          <span>
            <GridViewRoundedIcon className="icon" />
            Show:
            <span className='ms-2'>
              50 <ExpandMoreIcon className="icon" />
            </span>
          </span>
        </div>
      </div>

    </Wrapper>
  );
};
const Wrapper = styled.div`
.sort-by-cover{
    position: relative;
    margin-right: 10px;
}
  .sort-by {
    display: flex;
    align-items: center;
    background: #fff;
    border: 1px solid #f7f8f9;
    color: #777;
    padding: 9px 16px;
    border-radius: 10px;
    transition: all 0.3s ease 0s;
    cursor: pointer;
    border: 1px solid #ececec;
  }
  span {
    font-size: 16px;
    font-weight: 550;
  }
  .icon {
    margin: 0 10px;
  }
`;
export default SortByProduct;
