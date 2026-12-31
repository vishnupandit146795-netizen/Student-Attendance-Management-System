import { FAILED, REQUEST, SUCCESS } from "./Constant"


let inisitialState = {
    data: {},
    isLoading: false,
    error: null
}

export const loginReducer = (state = inisitialState, action) => {
    switch (action.type) {
        case REQUEST:
            return {
                ...state,
                isLoading: true,
                error: null,
            };
        case SUCCESS:
            return {
                ...state,
                isLoading: false,
                data:action.payload
            }

        case FAILED:
            return {
                ...state,
                isLoading:false,
                error:action.payload
            }
        default: return state;
    }
}