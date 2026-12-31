
import { CLOSE_CHANGE_PROFILE_IMAGE_MODAL, CLOSE_CONFERMATION_DELETE_MODAL, CLOSE_DESBOARDE_UPLOAD_IMAGE, CLOSE_EDIT_TABLE_DATA, CLOSE_LOGIN_MODAL, CLOSE_MARKED_ATTANDENCE_TABLE_MODAL, CLOSE_MARKED_MODAL, CLOSE_OTP_MODAL, CLOSE_PROFILE_MODAL, CLOSE_TABLE_ALLSTUDENT, CLOSE_TABLE_DEFAULTER, CLOSE_UPDATE_PROFILE_MODAL, CLOSE_UPLOAD_IMAGE, OPEN_CHANGE_PROFILE_IMAGE_MODAL, OPEN_CONFERMATION_DELETE_MODAL, OPEN_DESBOARDE_UPLOAD_IMAGE, OPEN_EDIT_TABLE_DATA, OPEN_LOGIN_MODAL, OPEN_MARKED_ATTANDENCE_TABLE_MODAL, OPEN_MARKED_MODAL, OPEN_OTP_MODAL, OPEN_PROFILE_MODAL, OPEN_TABLE_ALLSTUDENT, OPEN_TABLE_DEFAULTER, OPEN_UPDATE_PROFILE_MODAL, OPEN_UPLOAD_IMAGE } from "./Constant"

let initialState = {
    profileUpdate: false,
    changeImage: false,
    login: false,
    otp: false,
    profile: false,
    table: false,
    defaulterTable: false,
    uploadimage: false,
    confermationDeleteModal: false,
    editTableData: false,
    MarkedAttendence: false,
    MarkedAttendenceTable: false,
    id: null
}

export const modalReducer = (state = initialState, action) => {
    switch (action.type) {
        case OPEN_UPDATE_PROFILE_MODAL:
            return {
                ...state,
                profileUpdate: true
            };
        case CLOSE_UPDATE_PROFILE_MODAL:
            return {
                ...state,
                profileUpdate: false
            };
        case OPEN_CHANGE_PROFILE_IMAGE_MODAL:
            return {
                ...state,
                changeImage: true
            }
        case CLOSE_CHANGE_PROFILE_IMAGE_MODAL:
            return {
                ...state,
                changeImage: false
            }
        case OPEN_LOGIN_MODAL:
            return {
                ...state,
                login: true
            }
        case CLOSE_LOGIN_MODAL:
            return {
                ...state,
                login: false
            }
        case OPEN_OTP_MODAL:
            return {
                ...state,
                otp: true
            }
        case CLOSE_OTP_MODAL:
            return {
                ...state,
                otp: false
            }
        case OPEN_PROFILE_MODAL:
            return {
                ...state,
                profile: true
            }
        case CLOSE_PROFILE_MODAL:
            return {
                ...state,
                profile: false
            }
        case OPEN_TABLE_ALLSTUDENT:
            return {
                ...state,
                table: true
            }
        case CLOSE_TABLE_ALLSTUDENT:
            return {
                ...state,
                table: false
            }
        case OPEN_TABLE_DEFAULTER:
            return {
                ...state,
                defaulterTable: true
            }
        case CLOSE_TABLE_DEFAULTER:
            return {
                ...state,
                defaulterTable: false
            }
        case OPEN_UPLOAD_IMAGE:
            return {
                ...state,
                uploadimage: true
            }
        case CLOSE_UPLOAD_IMAGE:
            return {
                ...state,
                uploadimage: false
            }
        case OPEN_CONFERMATION_DELETE_MODAL:
            return {
                ...state,
                confermationDeleteModal: true,
                id: action.payload
            }
        case CLOSE_CONFERMATION_DELETE_MODAL:
            return {
                ...state,
                confermationDeleteModal: false
            }
        case OPEN_EDIT_TABLE_DATA:
            return {
                ...state,
                editTableData: true,
                id: action.payload
            }
        case CLOSE_EDIT_TABLE_DATA:
            return {
                ...state,
                editTableData: false,
            }
        case OPEN_MARKED_MODAL:
            return {
                ...state,
                MarkedAttendence: true
            }
        case CLOSE_MARKED_MODAL:
            return {
                ...state,
                MarkedAttendence: false
            }
        case OPEN_MARKED_ATTANDENCE_TABLE_MODAL:
            return {
                ...state,
                MarkedAttendenceTable: true
            }
        case CLOSE_MARKED_ATTANDENCE_TABLE_MODAL:
            return {
                ...state,
                MarkedAttendenceTable: false
            }
            
        default: return state;
    }
}