import React, { useRef, useEffect } from "react";
import styled from "styled-components";
import { DataContext } from "../Dropdown_Context/Context";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import ExitToAppOutlinedIcon from "@mui/icons-material/ExitToAppOutlined";
const Account = ({ id }) => {
  const { openDropdown, toggleDropdown, handleItemClick } = DataContext();
  const setDropdownOpen = openDropdown === id;

  const MenuBtnRef = useRef();
  const MenuDropdownRef = useRef();
  useEffect(() => {
    const OutsideClick = (e) => {
      if (
        MenuBtnRef.current &&
        !MenuBtnRef.current.contains(e.target) &&
        MenuDropdownRef.current &&
        !MenuDropdownRef.current.contains(e.target)
      ) {
        toggleDropdown(false);
      }
    };
    window.addEventListener("click", OutsideClick);
    return () => {
      window.removeEventListener("click", OutsideClick);
    };
  }, [toggleDropdown]);
  return (
    <Wrapper>
      <span
        className="position-relative"
        onClick={() => toggleDropdown(id)}
        ref={MenuBtnRef}
      >
        Account
      </span>

      {setDropdownOpen && (
        <div className="dropdown" ref={MenuDropdownRef}>
          <ul>
            <li onClick={() => handleItemClick(0, "My Account")}>
              <PersonOutlineIcon />
              <span>My Account</span>
            </li>
            <li onClick={() => handleItemClick(1, "Order Tracking")}>
              <LocationOnOutlinedIcon/> <span>Order Tracking</span>
            </li>
            <li onClick={() => handleItemClick(2, "My Voucher")}>
              <EventNoteOutlinedIcon />
              <span>My Voucher</span>
            </li>
            <li onClick={() => handleItemClick(3, "My Wishlist")}>
              <FavoriteBorderOutlinedIcon />
              <span>My Wishlist</span>
            </li>
            <li onClick={() => handleItemClick(4, "Setting")}>
              <TuneOutlinedIcon />
              <span>Setting</span>
            </li>
            <li onClick={() => handleItemClick(5, "Sign out")}>
              <ExitToAppOutlinedIcon />
              <span>Sign out</span>
            </li>
          </ul>
        </div>
      )}
    </Wrapper>
  );
};
const Wrapper = styled.div`
  .dropdown {
    position: absolute;
    top: 34px;
    right: -60px;
    width: 200px;
    height: auto;
    padding: 30px 20px 27px;
    box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.05);
    transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
    border-radius: 10px;
    border: 1px solid #ececec;
    z-index: 99;
    background-color: white;
    border-radius: 5px;
    ul {
      list-style: none;
      padding: 0;
      margin: 0;
      li {
        margin: 0 0 20px;
        span{
          margin-left: 7px;
        }
      }
    }
  }
  .active {
    background-color: green;
  }
`;
export default Account;
