import React, { useEffect, useRef } from "react";
import styled from "styled-components";
import { DataContext } from "../Dropdown_Context/Context";
import ExpandMoreSharpIcon from "@mui/icons-material/ExpandMoreSharp";
import ExpandLessSharpIcon from "@mui/icons-material/ExpandLessSharp";
const Dropdown_Menu = ({ id, placeholder, data }) => {
  const { openDropdown, toggleDropdown, handleItemClick } = DataContext();
  const setDropdown = openDropdown === id;
  const MenuBtnRef = useRef();
  const DropdownMenuRef = useRef();
  useEffect(() => {
    const ClickOutside = (e) => {
      if (
        MenuBtnRef.current &&
        !MenuBtnRef.current.contains(e.target) &&
        DropdownMenuRef.current &&
        !DropdownMenuRef.current.contains(e.target)
      ) {
        toggleDropdown(false);
      }
    };
    window.addEventListener("click", ClickOutside);
    return () => {
      window.removeEventListener("click", ClickOutside);
    };
  }, []);
  return (
    <Wrapper>
      <div
        className="menu_btn"
        onClick={() => toggleDropdown(id)}
        ref={MenuBtnRef}
      >
        <span>
          {placeholder}
          {setDropdown ? (
            <ExpandLessSharpIcon className="icon" />
          ) : (
            <ExpandMoreSharpIcon className="icon" />
          )}
        </span>
      </div>
      {setDropdown && (
        <div className="dropdown" ref={DropdownMenuRef}>
          <ul>
            {data.map((newItem, index) => (
              <li key={index} onClick={() => handleItemClick(id, newItem)}>
                {newItem}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Wrapper>
  );
};
const Wrapper = styled.div`
  z-index: 2;
  .dropdown {
    position: absolute;
    top: 23px;
    left: -60px;
   
    background-color: #ffffff;
    min-width: 200px;
    padding: 15px;
    transition: all 0.25s ease 0s;

    margin-top: 20px;
    border-radius: 10px;
  
    border: 1px solid #ececec;
    box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.05);
    ul {
      list-style: none;
      li {
        padding: 3px 10px;
        cursor: pointer;
        font-size: 15px;
        margin: 3px 0 0 4px;
        font-weight: 600;
        color: ${({ theme }) => theme.colors.menuColor};
        &:hover {
          color: ${({ theme }) => theme.colors.whiteColor};
          background-color: ${({ theme }) => theme.colors.greenColor};
          transition: all ease 0.4s;
        }
        span {
          padding-right: 12px;
        }
      }
    }
  }
  .icon {
    font-size: 18px;
    font-weight: 800;
  }
`;
export default Dropdown_Menu;
