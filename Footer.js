import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom"
import { openLoginModal } from "../Redux/Action/ModalAction"

function Footer() {
    let navigate = useNavigate()
    useSelector(state => state.modalReducer)
    let dispatch = useDispatch()
    let handleOpen = () => {
        dispatch(openLoginModal())
    }
    return (
        <div class="footer">
            <div class="footer-content">
                <p>© Lorem ipsum dolor sit amet.</p>
            </div>
            <div class="footer-link">
                <ul>
                    <li onClick={() => navigate("/")}>Home</li>
                    <li onClick={() => handleOpen()}>Login</li>
                    <li onClick={() => navigate("/StudentRegister")}>Register</li>

                </ul>
            </div>
        </div>
    )
}
export default Footer;