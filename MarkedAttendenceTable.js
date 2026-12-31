import React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { attendenceCommomFunction } from "../Redux/Action/getDataMarkedAction"

function MarkedAttendenceTable() {
    let Tabledata = useSelector(state => state.getMarkedAttandenceTableReducer.data)
    console.log("Tabledata>>>>>", Tabledata)
    let attendenceData = useSelector(state => state.modalReducer)
    let dispatch = useDispatch()
    useEffect(() => {
        dispatch(attendenceCommomFunction())
    }, [dispatch])

    return (
        <>
            <section style={{ display: attendenceData.MarkedAttendenceTable ? "block" : "none" }} className="table-allstudent">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Date</th>
                            <th>Day</th>
                            <th>Status</th>
                            {/* <th>Email</th> */}
                        </tr>
                    </thead>
                    <tbody>
                        {
                            Tabledata?.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.id}</td>
                                    <td><img src="https://i.pinimg.com/474x/4b/71/f8/4b71f8137985eaa992d17a315997791e.jpg" alt="" width="30px" height="30px" className="img-table-profile" />{item.name}</td>
                                    <td>{item.date}</td>
                                    <td>{item.day}</td>
                                    <td>{item.status}</td>

                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </section>
        </>
    )
}

export default MarkedAttendenceTable