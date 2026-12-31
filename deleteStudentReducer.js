import { DELETE_STUDENT_DATA } from "./Constant"



const initialState = {
  students: [],

};

export const deleteStudentReducer = (state = initialState, action) => {

  switch (action.type) {
    case DELETE_STUDENT_DATA:
      return {
        ...state,
        students: action.payload
      };
    default:
      return state;
  }
};




