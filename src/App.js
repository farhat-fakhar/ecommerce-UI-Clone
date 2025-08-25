import { BrowserRouter, Route, Routes } from "react-router-dom";
 import { ThemeProvider } from "styled-components";
import Header from "./Component/Header/Header";
import {GlobalStyle}  from "./Component/GlobalStyle/GlobalStyle";
import Home from "./Component/Home/Home";
import Footer from "./Component/Footer/Footer";
import ProductListing from "./Component/ProductListing/ProductListing";
import ProductDetail from "./Component/ProductDetails/ProductDetail";
import OfferPage from "./Component/OfferPage/OfferPage";
import Featured from "./Component/Featured/Featured";
 function App() {
  const theme = {
   colors:{
    greenColor: "#009f7f",
    bgColor:"#f3f4f6",
    borderColor:"#e5e7eb",
    textColor:"#333333",
    yellowColor:"#eab308",
    whiteColor:"#ffffff",
    menuColor:"#7E7E7E",
    headingColor: "#253D4E"
   }
  };

  return (
    <> 
      <BrowserRouter>            
          <ThemeProvider theme={theme}>
          <GlobalStyle />
          <Header/>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/productlisting" element={<ProductListing/>}/>
            <Route path="/productdetail" element={<ProductDetail/>}/>
          </Routes>
          <OfferPage/>
          <Featured/>
          <Footer/>
        </ThemeProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
