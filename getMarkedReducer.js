import { GET_MARKED_AATENDENCE_TABLE_FAILED, GET_MARKED_AATENDENCE_TABLE_REQUEST, GET_MARKED_AATENDENCE_TABLE_SUCCES } from "./Constant"

let initialstate = {
    data: [],
    isloading: false,
    error: false
}
export const getMarkedAttandenceTableReducer = (state = initialstate, action) => {
    switch (action.type) {
        case GET_MARKED_AATENDENCE_TABLE_REQUEST:
            return {
                ...state,
                isloading: true,
                error: false
            }
        case GET_MARKED_AATENDENCE_TABLE_SUCCES:
            return {
                ...state,
                isloading: false,
                data:action.payload
            }
        case GET_MARKED_AATENDENCE_TABLE_FAILED:
            return {
                ...state,
                isloading: false,
                error: true
            }
        default: return state
    }
}