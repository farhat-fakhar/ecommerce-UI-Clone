import React from "react";
import { Rating } from "@mui/material";

const ProductRating = () => {
  return (
    <>
      <Rating name="read-only" value={4} readOnly />
      <span className="ms-2 ">(4.1) </span>
    </>
  );
};

export default ProductRating;
