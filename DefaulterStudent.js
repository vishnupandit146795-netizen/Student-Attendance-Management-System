import React from "react";
import { useSelector } from "react-redux";

function DefaulterStudent() {
    let defaulter = useSelector((state) => state.modalReducer)
    return (
        <section style={{ display: defaulter.defaulterTable ? "block" : "none" }}>
            <table>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Address</th>
                </tr>
                <tr>
                    <td>1</td>
                    <td>vishnu</td>
                    <td>sp@gmail.com</td>
                    <td>Germany</td>
                </tr>
                <tr>
                    <td>2</td>
                    <td>manjit</td>
                    <td>vp@gmail.com</td>
                    <td>Mexico</td>
                </tr>
                <tr>
                    <td>3</td>
                    <td>mohit</td>
                    <td>np@gmail.com</td>
                    <td>Austria</td>
                </tr>
                <tr>
                    <td>4</td>
                    <td>yogesh</td>
                    <td>kp@gmail.com</td>
                    <td>UK</td>
                </tr>
                <tr>
                    <td>5</td>
                    <td>anmol</td>
                    <td>lp@gmail.com</td>
                    <td>Canada</td>
                </tr>
                <tr>
                    <td>6</td>
                    <td>rohit</td>
                    <td>sk@gmai.com</td>
                    <td>Italy</td>
                </tr>
            </table>
        </section>
    )
}
export default DefaulterStudent;