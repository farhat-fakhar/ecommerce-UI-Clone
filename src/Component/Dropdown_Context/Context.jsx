import { createContext, useContext, useEffect, useReducer } from "react";
import axios from "axios";
import reducer from "./ContextReducer";

export const UserContext = createContext();

export const ContextProvider = ({ children }) => {
  const API = " https://mealie.io/api/recipes";
  // https://dummyjson.com/products                 good
  // https://fakestoreapi.com/products 
  // https://api.escuelajs.co/api/v1/products      good 
  // Initial state
  const initialState = {
    openDropdown: null,
    filterCategoryItem: [],
    selectedItems: {},
    filterCategoryItem: [],
    searchQuery: "",
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  // Fetch API data
  const fetchApiData = async (url) => {
    dispatch({ type: "API_Data_Loading" });
    try {
      const response = await axios.get(url);
      const Api_Data = await response.data;
  
      console.log(Api_Data);
      

      dispatch({ type: "fetchApiData",  });
    } catch (error) {
      dispatch({ type: "API_Data_Error" });
    }
  };

  useEffect(() => {
    fetchApiData(API);
  }, [API]);
  

  //  DropDown Open functionality
  const toggleDropdown = (dropdownID) => {
    dispatch({ type: "OPEN DROPDOWN", payload: dropdownID });
  };
  // Close DropDown functionality
  const closeDropdown = () => {
    dispatch({ type: "CLOSE DROPDOWN" });
  };

  const setSelectedItem = (id, value) => {
    dispatch({ type: "SET_SELECTED_ITEM", payload: { id, value } });
  };

  const handleItemClick = (id, value) => {
    setSelectedItem(id, value);
    closeDropdown();
  };

  const getSelectedValue = (id, placeholder) => {
    return state.selectedItems[id] || placeholder;
  };

  const handleSearchInput = (searchQuery) => {
    dispatch({ type: "SET_SEARCH_QUERY", payload: searchQuery });
  };

  const getFilteredItems = (data) => {
    if (!state.searchQuery) {
      return data;
    }
    return data.filter((item) =>
      item.toLowerCase().includes(state.searchQuery.toLowerCase())
    );
  };

  return (
    <UserContext.Provider
      value={{
        ...state,
        toggleDropdown,
        closeDropdown,
        setSelectedItem,
        handleItemClick,
        getSelectedValue,
        handleSearchInput,
        getFilteredItems,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
export const DataContext = () => {
  return useContext(UserContext);
};
