import React, { useEffect, useState } from "react";
import { closeEditTableData } from "../Redux/Action/ModalAction"
import { useDispatch, useSelector } from "react-redux";
import { getDataStudent } from "../Redux/Action/getStudentAction";
import { editDataCommon } from "../Redux/Action/editDataAction";

function EditData() {
    let Conferm = useSelector(state => state.modalReducer)
    useSelector(state => state.getStudentReducer.data)
    let { userData } = useSelector(state => state.formFillData)
    console.log("userData>>>>>>", userData)
    let dispatch = useDispatch()
    let [formValue, setFormValues] = useState({
        name: "",
        email: "",
        class: "",
        year: "",
        batch: ""
    });
    useEffect(() => {
        if (userData) {
            setFormValues({
                id: userData.id,
                name: userData.name || "",
                email: userData.email || "",
                class: userData.class || "",
                year: userData.year || "",
                batch: userData.batch || "",
                password: userData.password || ""

            })
        }
    }, [userData])
    let handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormValues((prevValues) => ({ ...prevValues, [name]: value }));
    }
    let handleSubmit = (event) => {
        event.preventDefault()
        dispatch(editDataCommon(formValue))
    }
    let editPopUp = () => {
        dispatch(closeEditTableData())
        dispatch(getDataStudent())
    }


    return (
        <section style={{ display: Conferm.editTableData ? "block" : "none" }} className="modal-8">
            <div id="id01" class="modal-8-6">
                <form className="modal-content" onSubmit={handleSubmit}>
                    <div className="container">
                        <div><span className="c-edit" onClick={() => dispatch(closeEditTableData())}>&times;</span></div>
                        <p>Edit your detail</p>
                        {/* <input type="text" name="name" placeholder="Enter your name" className="input-edit" value={formValue.id} readOnly /><br /> */}
                        <input type="text" name="name" placeholder="Enter your name" className="input-edit" value={formValue.name} onChange={handleInputChange} required /><br />
                        <input type="text" name="email" placeholder="Enter your email" className="input-edit" value={formValue.email} onChange={handleInputChange} required/><br />
                        <input type="text" name="class" placeholder="Enter your class" className="input-edit" value={formValue.class} onChange={handleInputChange} required/><br />
                        <input type="text" name="year" placeholder="Enter your year" className="input-edit" value={formValue.year} onChange={handleInputChange} required/><br />
                        <input type="text" name="batch" placeholder="Enter your batch" className="input-edit" value={formValue.batch} onChange={handleInputChange} required/><br />
                        <input type="text" name="password" placeholder="Enter your password" className="input-edit" value={formValue.password} onChange={handleInputChange} required readOnly/><br />
                        <button type="Submit" class="deletebtn1" onClick={() => editPopUp()}>Submit</button>
                    </div>
                </form>
            </div>
        </section>
    )
}
export default EditData
