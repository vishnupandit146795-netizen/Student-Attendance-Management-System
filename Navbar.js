import React from "react";
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import { openLoginModal } from "../Redux/Action/ModalAction"
import Login from "./Login";

function Navbar() {
    // let navigate = useNavigate()
    // useSelector(state=>state.modalReducer)
    let dispatch = useDispatch();

    let handleOpen = () => {
        dispatch(openLoginModal())
    }
    return (
        <>
            <section className="navbar">
                <ul>
                    <li className="logo"><img src="https://www.eattendance.com/wp-content/uploads/2017/04/logo@2x.png" alt="" width="120px" height="50px" /></li>
                    <li className="nav"><Link to="/">Home</Link></li>
                    <li onClick={() => handleOpen()} className="nav"><Link to="">Login</Link></li>
                    <li className="nav"><Link to="/StudentRegister">Student Registration</Link></li>
                    <li className="nav"><Link to="/TeacherRegister">Teacher Registration</Link></li>
                    <li className="nav-togle"><i class="fa-solid fa-bars"></i></li>
                    <li>
                        <div className="icon">
                            <a href=""><i className="fa-brands fa-square-twitter"></i></a>
                            <a href=""><i className="fa-brands fa-facebook"></i></a>
                            <a href=""><i className="fa-brands fa-instagram"></i></a>
                            <a href=""><i className="fa-brands fa-linkedin"></i></a>
                        </div>
                    </li>
                </ul>
            </section>
            {<Login />}


        </>
    )
}
export default Navbar;