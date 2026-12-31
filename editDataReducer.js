import { EDIT_DATA_FAILED, EDIT_DATA_REQUEST, EDIT_DATA_SUCCESS } from "./Constant"

let initialstate = {
    userData: [],
    isLoading: false,
    error: false
}
export const editDataReducer = (state = initialstate, action) => {
    switch (action.type) {
        case EDIT_DATA_REQUEST:
            return {
                ...state,
                isLoading: true,
                error: false
            }
        case EDIT_DATA_SUCCESS:
            return {
                ...state,
                isLoading: false,
                userData: action.payload
            }
        case EDIT_DATA_FAILED:
            return {
                ...state,
                isLoading: false,
                error: action.payload
            }
        default: return state
    }
}