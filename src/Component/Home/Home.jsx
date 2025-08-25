import React from "react";
import Hero from "./Hero";
import Feature_category from "../Feature_Category/Feature_category";
import TopProducts from "../Top_Products/TopProducts";
import BestSell from "../BestSell/BestSell";
import OfferPage from "../OfferPage/OfferPage";
import Featured from "../Featured/Featured";
 
const Home = () => {
  return (
    <>
      <Hero />
      <Feature_category />
      <TopProducts/>
      <BestSell/>
      <OfferPage/>
      <Featured/>
    
    </>
  )
};

export default Home;
