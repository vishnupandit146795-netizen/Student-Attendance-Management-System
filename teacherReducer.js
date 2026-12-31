import { SUCCESS,REQUEST, FAILED } from "./Constant"

let inisitialstate={
  data:{},
  isLoading:false,
  error:false
}
export const teacherReducer=(state =inisitialstate,action)=>{
 switch(action.type){
    case REQUEST:
        return{
             ...state,
             isLoading:true,
             error:false
        }
        case SUCCESS:
        return{
            ...state,
            isLoading:false,
            data:action.payload
        }
        case FAILED:
        return{
             ...state,
             isLoading:false,
             error:action.payload
        }
        default:return state;

 }
}