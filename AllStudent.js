import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getDataStudent } from "../Redux/Action/getStudentAction"
import { openConfemationDeleteModal } from "../Redux/Action/ModalAction"
import { openEditTableData } from "../Redux/Action/ModalAction"
import ConfermationDelete from "./ConfermationDelete";
import EditData from "./EditData";
import { handleUserData } from "../Redux/Action/getFormData";


function AllStudent() {
    let data = useSelector(state => state.getStudentReducer.data)
    let table = useSelector(state => state.modalReducer)
    let confirmation = useSelector(state => state.modalReducer)
    // console.log("allStudentTableData>>>>>>>>>>>>>>>>>>>>>", data)
    // console.log("confirmation>>>>>>", confirmation)
    let dispatch = useDispatch()
    useEffect(() => {
        dispatch(getDataStudent())
    }, [dispatch])

    let openConfermation = (id) => {
        dispatch(openConfemationDeleteModal(id))
    }
    let openEditTable = (id) => {
        dispatch(openEditTableData(id))
        dispatch(handleUserData(id))
    }


    return (
        <>

            <section style={{ display: table.table ? "block" : "none" }} className="table-allstudent">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Class</th>
                            <th>Email</th>
                            <th>year</th>
                            <th>Batch</th>
                            <th>Password</th>
                            <th>Status</th>
                            <th>Edit</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data?.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.id}</td>
                                    <td><img src="https://i.pinimg.com/474x/4b/71/f8/4b71f8137985eaa992d17a315997791e.jpg" alt="" width="30px" height="30px" className="img-table-profile" />{item.name}</td>
                                    <td>{item.class}</td>
                                    <td>{item.email}</td>
                                    <td>{item.year}</td>
                                    <td>{item.batch}</td>
                                    <td>{item.password}</td>
                                    <td>Active</td>
                                    <td><button className="teable-btn" type="button" onClick={() => openEditTable(item.id)}>Edit</button></td>
                                    <td><button className="teable-btn" type="button" data-toggle="modal" data-target="#delete" onClick={() => openConfermation(item.id)} style={{ background: "red" }}>delete</button></td>

                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </section>
            <ConfermationDelete />
            <EditData />
        </>
    )

}

export default AllStudent;