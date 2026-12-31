import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {closeUploadImage} from "../Redux/Action/ModalAction"

function UploadImage(){
    let uploadimagedata = useSelector(state=>state.modalReducer)
    console.log("uploadimagedata",uploadimagedata)
    let dispatch = useDispatch()
    // let handleCloseModal =()=>{
    //     dispatch(closeUploadImage())
    // }
    return(
        <section style={{dispaly:uploadimagedata.uploadimage ? "block":"none"}} className="modal-8 ">
         <div id="id01" class="modal-8-6">
                <form className="modal-content">
                    <div className="container">
                        <div><span className="c-edit" onClick={()=> dispatch(closeUploadImage())}>&times;</span></div>
                        <p>Edit your detail</p>
                        <input type="text" name="name" placeholder="Enter your name" className="input-edit"/><br />
                       
                        <button type="Submit" className="deletebtn1">Submit</button>

                    </div>
                </form>
            </div>
    </section>
    )
}
export default UploadImage