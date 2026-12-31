import { PRACTICE_FAILED, PRACTICE_REQUEST, PRACTICE_SUCCESS } from "./Constant"

let initialstate = {
    data: {},
    isloading: false,
    error: false
}

export const PracticeReducer = (state = initialstate, action) => {
    switch (action.type) {
        case PRACTICE_REQUEST:
            return {
                ...state,
                isloading: true,
                error: false
            }
        case PRACTICE_SUCCESS:
            return {
                ...state,
                isloading: false,
                data: action.payload
            }
        case PRACTICE_FAILED:
            return {
                ...state,
                isloading: false,
                error: action.payload

            }
        default: return state

    }
}