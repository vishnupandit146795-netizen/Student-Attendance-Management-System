import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeConfermationDeleteModal } from "../Redux/Action/ModalAction"
import { deleteSuccess } from "../Redux/Action/deleteStudentAction"
import { getDataStudent } from "../Redux/Action/getStudentAction"


function ConfermationDelete() {
  let Conferm = useSelector(state => state.modalReducer)
  let data = useSelector(state => state.getStudentReducer.data)
  const item = useSelector((state) => state.deleteStudentReducer);
  let dispatch = useDispatch()
  // useEffect(() => {
  //   dispatch(getDataStudent())
  // })
  let closeConfermation = () => {
    dispatch(closeConfermationDeleteModal())
  }
  const handleDelete = () => {
    dispatch(deleteSuccess(Conferm.id));
    dispatch(closeConfermation())
    dispatch(getDataStudent())
  };
  console.log("Conferm>>>>>>>", Conferm)
  return (
    <section style={{ display: Conferm.confermationDeleteModal ? "block" : "none" }} className="modal">
      <div id="id01" className="moda-con">
        <form className="modal-content">
          <div className="container">
            <h1>Delete Account</h1>
            <p>Are you sure you want to delete your account?</p>
            <button type="button" className="cancelbtn" onClick={() => closeConfermation()}>Cancel</button>
            <button type="button" className="deletebtn" onClick={() => { handleDelete(item.id) }}>Delete</button>

          </div>
        </form>
      </div>

    </section>

  )
}
export default ConfermationDelete;