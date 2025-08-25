import React from 'react'
import styled from 'styled-components'
import { FiSend , FiFacebook} from "react-icons/fi";

const Subscription = () => {
  return (
    <Wrapper>
    <div className="form-btn">
     <form class="form-subcriber d-flex position-relative">
        <FiSend className="icon position-absolute"/>
          <input type="email" placeholder="Your emaill address" />
          <button class="btn" type="submit">
            Subscribe
          </button>
        </form>
        </div>
    </Wrapper>
  )
}
const Wrapper=styled.div`
.form-btn {
    background-color: white;
    max-width: 450px;
    .icon{
      font-size: 20px;
      top: 50%;
      opacity: 0.8;
      left: 4%;
      transform: translateY(-50%);
      margin-right: 20px;
    }
    input {
      border: 0;
      padding-left: 50px;
      font-size: 16px;
      width: 100%;
      outline: none;
    }
    .btn {
      font-size: 16px;
      font-weight: 500;
      padding: 15px 40px;
      color: #ffffff;
      border: none;
      background-color: #3bb77e;
      border: 1px solid #29a56c;
    }
  }
`
export default Subscription
