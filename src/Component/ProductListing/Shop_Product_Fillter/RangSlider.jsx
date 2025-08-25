import React from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import styled from "styled-components";

function valuetext(value) {
  return `$${value}`;
}

const RangeSlider = () => {
  const [value, setValue] = React.useState([500, 1000]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Wrapper>
      <Box>
        <div className="title">
          <p>Price Range</p>
        </div>

        <CustomSlider
          min={500}
          max={1000}
          step={10}
          value={value}
          onChange={handleChange}
          valueLabelDisplay="auto"
          getAriaLabel={() => "Price range"}
          getAriaValueText={valuetext}
        />
        <div>
          <div className="caption d-flex justify-content-between align-items-center">
            <div className="d-flex">
              <span>From:</span>
              <p>${value[0]}</p>
            </div>
            <div className="d-flex">
              <span>To:</span> <p>${value[1]}</p>
            </div>
          </div>
        </div>
      </Box>
    </Wrapper>
  );
};

// Styled component for the custom slider
const CustomSlider = styled(Slider)`
  &.MuiSlider-root {
    color: #009f7f; /* Main track color */
  }
  .MuiSlider-thumb {
    background-color: #009f7f; /* Thumb color */
    border: 2px solid #4CAF50;
  }
  .MuiSlider-rail {
    background-color: #009f7f; /* Rail color (inactive track) */
  }
  .MuiSlider-track {
    background-color: #009f7f; /* Active track color */
  }
`;

const Wrapper = styled.div`
  .title {
    p{
    font-size: 18px;
    font-weight: 800;
    color: ${({theme})=>theme.colors.textColor};
  }
  }
  span {
    color: ${({ theme }) => theme.colors.menuColor};
    font-size: 16px;
    font-weight: 600;
  }
  p {
    color: ${({ theme }) => theme.colors.greenColor};
    font-size: 16px;
    font-weight: 600;
    margin-left: 5px;
  }
  
`;

export default RangeSlider;
