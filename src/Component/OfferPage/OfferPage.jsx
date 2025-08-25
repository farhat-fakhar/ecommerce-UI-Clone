// import React from "react";
// import { Col, Image, Row } from "react-bootstrap";
// import styled from "styled-components";
// import Subscription from "../Home/Subscription";

// const OfferPage = () => {
//   return (
//     <Wrapper>
//       <Row className="d-flex ">
//         <Col lg={12} className="position-relative border d-flex justify-content-center align-items-center">
//           <Image src="/images/banner-10.png" fluid/>
//           <Row className="border content position-absolute border">
//             <Col className="d-flex justify-content-center align-items-center border" lg={6}><Subscription/></Col>
//             <Col className="d-flex justify-content-center align-items-center border" lg={6}><Subscription/></Col>
//           </Row>
//         </Col>

//       </Row>
//     </Wrapper>
//   );
// };
// const Wrapper = styled.div`
//   padding: 0 30px;
//   margin-top: 80px;
//   .content {
//     top: 50%;
//     left: 10%;
//     transform: translateY(-50%);
//   }
// `;

// export default OfferPage;
import React from "react";
import { Col, Image, Row } from "react-bootstrap";
import styled from "styled-components";
import Subscription from "../Home/Subscription";

const OfferPage = () => {
  return (
    <Wrapper>
      <Row className="d-flex justify-content-center align-items-center position-relative">
        <Col lg={12} md={12} sm={12} className="position-relative p-0">
          <Image src="/images/banner-10.png" fluid />
          <div className="position-absolute content d-flex justify-content-center align-items-center">
            <Col className="d-flex  flex-column justify-content-start align-items-start">
              <h2>Stay home & get your daily needs from our shop</h2>
              <div className="d-flex">
              <p>Start You'r Daily Shopping with <span>Nest Mart</span></p>
              </div>
              <Subscription />
            </Col>
            <Col className="d-flex justify-content-start align-items-center">
              <Image src="/images/banner-9.png" fluid />
            </Col>
          </div>
        </Col>
      </Row>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  padding: 0 30px;
  margin-top: 50px;
  .content {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 90%;
    padding: 20px;
    border-radius: 10px;
  }
  h2{
    font-size: 40px;
    margin-bottom: 20px;
  }
  p{
    font-size: 18px;
    font-weight: 600;
    font-family: inherit;
    span{
      color: ${({theme})=>theme.colors.greenColor};
      margin-bottom: 15px;
    }
  }
`;

export default OfferPage;
