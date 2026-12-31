import { SUCCESS_USER_DATA } from "./Constant";

const initialState = {
    userData: [],
  
  };
  
  export const formFillData = (state = initialState, action) => {
  
    switch (action.type) {
        case SUCCESS_USER_DATA:
            return {
                ...state,
                isLoading: false,
                userData: action.payload
            }
      default:
        return state;
    }
  };