const reducer = (state, action) => {
  switch (action.type) {
    case "OPEN DROPDOWN":
      return{
        ...state,
        openDropdown:state.openDropdown===action.payload ? "null" : action.payload
       }
      case "CLOSE DROPDOWN":
      return{
        ...state,
        openDropdown:null
      }
      case "SET_SELECTED_ITEM":
        const { id, value } = action.payload;
        return {
          ...state,
          selectedItems: {
            ...state.selectedItems,
            [id]: value,  
          },
        };
        case "SET_SEARCH_QUERY":
          return {
            ...state,
            searchQuery: action.payload,
          };
    default:
      return state;
  }
};

export default reducer;
