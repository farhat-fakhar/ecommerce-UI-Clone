import React from "react";
import styled from "styled-components";
import RangSlider from "./RangSlider";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import CustomButton from "../../Top_Products/CustomButton";
import FilterAltOffOutlinedIcon from "@mui/icons-material/FilterAltOffOutlined";
const PriceFilter = () => {
  return (
    <Wrapper>
      <div className="title ">
        <h2>Fill by price</h2>
      </div>
      <div className="slider">
        <RangSlider />
      </div>
      <div className="list-group">
       
        <div className="check-box my-3">
        <p>Color</p>
          <FormGroup
            sx={{ "& .MuiSvgIcon-root": { fontSize: 20, color: "#7E7E7E" } }}
          >
            <FormControlLabel control={<Checkbox />} label="Red (20)" />
            <FormControlLabel control={<Checkbox />} label="Green (12)" />
            <FormControlLabel control={<Checkbox />} label="Blue (18)" />
          </FormGroup>
        </div>
        <div className="condition-box my-3">
          <p>Items Conditions</p>
          <FormGroup
            sx={{ "& .MuiSvgIcon-root": { fontSize: 20, color: "#7E7E7E" } }}
          >
            <FormControlLabel control={<Checkbox />} label="New (20)" />
            <FormControlLabel control={<Checkbox />} label="Refurbished (27)" />
            <FormControlLabel control={<Checkbox />} label="Used (45)" />
          </FormGroup>
          <div className="filter mt-3">
            <CustomButton name="Apply Filter" icon={<FilterAltOffOutlinedIcon />} />
          </div>{" "}
        </div>
      </div>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  position: relative;
  margin-top: 20px;
  padding: 30px;
  border: 1px solid #ececec;
  border-radius: 15px;
  box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.05);
  .title {
    margin-bottom: 20px;
  }
  h2 {
    position: relative;
    border-bottom: 1px solid #ececec;
    padding: 10px 10px 10px 0;
    font-size: 24px;
    &::after {
      content: "";
      width: 150px;
      height: 2px;
      position: absolute;
      bottom: 0;
      left: 0;
      background-color: #bce3c9;
    }
  }
  p{
    font-size: 18px;
    font-weight: 800;
    color: ${({theme})=>theme.colors.textColor};
  }
.TGMSw span {
color: white;
}
.css-cp2j25-MuiSlider-thumb{
  background-color: green;
}
`;
export default PriceFilter;
