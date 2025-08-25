import React, { useEffect, useRef } from "react";
import styled from "styled-components";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { DataContext } from "../Dropdown_Context/Context";

const Nav_Category = ({ data, id, placeholder }) => {
  const {
    openDropdown,
    toggleDropdown,
    handleItemClick,
    getSelectedValue,
    handleSearchInput,
    getFilteredItems,
  } = DataContext();
  const setOpenDropdown = openDropdown === id;
  const selectedValue = getSelectedValue(id, placeholder);
  const filteredItems = getFilteredItems(data);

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
      <span onClick={() => toggleDropdown(id)} ref={MenuBtnRef}>
        {selectedValue}
        {setOpenDropdown ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </span>
      {setOpenDropdown && (
        <div className="dropdown position-absolute" ref={MenuDropdownRef}>
          <form action="" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              name="text"
              placeholder="search..."
              onChange={(e) => handleSearchInput(e.target.value)}
            />
          </form>
          <ul className="p-0 m-0 drop">
            {filteredItems.map((newItem, index) => (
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
  .active {
    background-color: ${({ theme }) => theme.colors.borderColor};
  }
  .dropdown {
    top: 50px;
    left: 0;

    width: 110%;
    border-top: none;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
    border: 1px solid ${({ theme }) => theme.colors.borderColor};
    border-radius: 0 0 4px 4px;
    padding: 15px;
    background-color: white;
    z-index: 99;
    ul {
      list-style: none;
      li {
        font-size: 15px;
        color: ${({ theme }) => theme.colors.menuColor};
        padding: 3px 5px;

        &:hover {
          width: 100%;
          background-color: ${({ theme }) => theme.colors.greenColor};
          color: ${({ theme }) => theme.colors.whiteColor};
          transition: all 0.2s ease;
        }
      }
    }
  }
  .drop {
    overflow-y: auto;
    overflow-x: hidden;
    height: 200px;
  }
  .drop::-webkit-scrollbar {
    width: 7px;
  }

  .drop::-webkit-scrollbar-track {
    background: silver;
  }
  .drop::-webkit-scrollbar-thumb {
    background-color: ${({ theme }) => theme.colors.menuColor};
    border-radius: 10px;
  }
  span {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    position: relative;
    vertical-align: middle;
    border-right: 1px solid ${({ theme }) => theme.colors.borderColor};
    padding-right: 15px;
    cursor: pointer;
  }
  input {
    width: 100%;

    border: 1px solid ${({ theme }) => theme.colors.borderColor};
    padding: 7px 12px;
    font-size: 16px;
    outline: none;
    margin-bottom: 5px;
  }
`;
export default Nav_Category;
