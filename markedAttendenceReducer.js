import { MARKED_ATTENDENCE_FAILED, MARKED_ATTENDENCE_REQUEST, MARKED_ATTENDENCE_SUCCESS } from "./Constant"

let inisitialState = {
    data: {},
    isloading: false,
    error: false
}

export const markedAttendenceReducer = (state = inisitialState, action) => {
    switch (action.type) {
        case MARKED_ATTENDENCE_REQUEST:
            return {
                ...state,
                isloading: true,
                error: false
            }
        case MARKED_ATTENDENCE_SUCCESS:
            return {
                ...state,
                isloading: false,
                data: action.payload
            }
        case MARKED_ATTENDENCE_FAILED:
            return {
                ...state,
                isloading: false,
                error: true
            }
        default: return state;
    }

}