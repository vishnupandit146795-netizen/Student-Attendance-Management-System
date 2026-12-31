import { DECREASE, INCREASE,RESET } from "./Constant"


let inisitialState = {
    count: 0
}
export const counterReducer = (state = inisitialState, action) => {
    switch (action.type) {
        case INCREASE:
            return {
                ...state,
                count: state.count + 1
            };
            case DECREASE:
                if(state.count > 0){
                return{
                    ...state,
                    count:state.count-1
                        
                    }
                };
                case RESET:
                    return{
                        ...state,
                        count:0
                    }
        default: return state;
    }
}