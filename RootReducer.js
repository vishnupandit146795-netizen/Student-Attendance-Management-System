
import { combineReducers } from "redux";
import { counterReducer } from "./counterReducer";
// import {loginReducer} from "./loginReducer"
import { teacherReducer } from "./teacherReducer";
import { studentReducer } from "./studentReducer";
import { modalReducer } from "./modalReducer"
import {getStudentReducer} from "./getStudentReducer"
import {deleteStudentReducer} from "./deleteStudentReducer"
import {markedAttendenceReducer} from "./markedAttendenceReducer"
import {getMarkedAttandenceTableReducer} from "./getMarkedReducer"
import {editDataReducer} from "./editDataReducer"
import {formFillData}from "./formDataReducer"
import {PracticeReducer} from "./PracticeReducer"

export default combineReducers({
    counterReducer: counterReducer,
    // loginReducer :loginReducer,
    teacherReducer:teacherReducer,
    studentReducer:studentReducer,
    modalReducer:modalReducer,
    getStudentReducer:getStudentReducer,
    deleteStudentReducer:deleteStudentReducer,
    markedAttendenceReducer:markedAttendenceReducer,
    getMarkedAttandenceTableReducer:getMarkedAttandenceTableReducer,
    editDataReducer:editDataReducer,
    formFillData:formFillData,
    PracticeReducer:PracticeReducer
})