import { ALLSTUDENTFAILED,ALLSTUDENTSUCCESS, ALLSTUDENTREQUEST } from "./Constant"

let inisitialstate={
  data:[],
  isLoading:false,
  error:false
}

export const getStudentReducer=(state =inisitialstate,action)=>{
     console.log("action>>>>>>>>",action);
 switch(action.type){
    case ALLSTUDENTREQUEST:
        return{
             ...state,
             isLoading:true,
             error:false
        }
        case ALLSTUDENTSUCCESS:
        return{
            ...state,
            isLoading:false,
            data:action.payload
        }
        case ALLSTUDENTFAILED:
        return{
             ...state,
             error:true
        }
        default:return state;
        
 }
}