import React from "react";
import { useFormik } from "formik";
import { loginAttendence } from "./Modal/Schema/SchemaValiadion";
import OtpModal from "./Modal/OtpModal";
import { useDispatch, useSelector } from "react-redux";
import { closeLoginModal } from "../Redux/Action/ModalAction"
import { openOtpModal } from "../Redux/Action/ModalAction"
import { toast, ToastContainer } from "react-toastify"

function Login() {
    let show = useSelector(state => state.modalReducer)
    let otp = useSelector(state => state.modalReducer)
    let dispatch = useDispatch()

    let handleClose = () => {
        dispatch(closeLoginModal())
    }
    let initialValues = {
        email: "",
        password: ""
    }
    let formik = useFormik({
        initialValues: initialValues,
        onSubmit: (values, { resetForm }) => {
            console.log(values)
            resetForm();
            if (values.email === "vishnupandey@gmail.com") {
                dispatch(openOtpModal(toast.success("login suceesfully")))
            } else {
                toast.error("wrong email")
            }

        },
        validationSchema: loginAttendence,
    })
    return (
        <section style={{ display: show.login ? "block" : "none" }} className="modal-login">
            <div className="outer-content">
                <div className="student-content">
                    <OtpModal />
                    <ToastContainer
                        position="top-center"
                        autoClose={5000}
                        hideProgressBar={false}
                        newestOnTop={false}
                        closeOnClick
                        rtl={false}
                        pauseOnFocusLoss
                        draggable
                        pauseOnHover
                        theme="colored"
                    />

                    <div className="form">
                        <form onSubmit={formik.handleSubmit}>
                            <div className="inner-form " id="login">
                                <h4>Login</h4>
                                <div>
                                    <input className="input" type="email" placeholder="Enter your email" name="email" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                                    {formik.errors.email && formik.touched.email ? <p>{formik.errors.email}</p> : null}
                                </div>
                                <div>
                                    <input className="input" type="password" placeholder="Enter your password" name="password" value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                                    {formik.errors.password && formik.touched.password ? <p>{formik.errors.password}</p> : null}
                                </div>
                                <div>
                                    <button className="student-botton" type="submit">Login</button>
                                    <button className="login-close-botton " type="button" onClick={() => handleClose()}>Close</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div>
                </div>
            </div>
            <div className=" bottem-content">

            </div>

        </section>




    )
}
export default Login;