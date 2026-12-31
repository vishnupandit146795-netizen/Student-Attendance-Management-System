import React from "react";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { handleApiTeacher } from "../Redux/Action/teacherAction";
import { teacherSchema } from "./Modal/Schema/SchemaValiadion";
import { toast, ToastContainer } from "react-toastify"

function TeacherRegister() {
    useSelector((state) => state.TeacherReducer)
    let dispatch = useDispatch()
    let initialValues = {
        name: "",
        email: "",
        subject: "",
        password: ""
    }
    let formik = useFormik({
        initialValues: initialValues,
        onSubmit: (values, { resetForm }) => {
            console.log(values)
            toast.success("Registarion Succesfuly")
            dispatch(handleApiTeacher(values))
            resetForm();
        },
        validationSchema: teacherSchema,
    })
    return (

        <section>
            <div className="outer-content">
                <div className="student-content">
                    <h1>Create an <br /> account for Teacher</h1>
                    <p>Please fill in your appropriate detail to <br />register yourself in the attendence portal</p>
                    <div className="form">
                        <form onSubmit={formik.handleSubmit}>
                            <div className="inner-form">
                                <h4>Fill your details</h4>
                                <div>
                                    <input className="input" type="text" placeholder="Enter your name" name="name" value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                                    {formik.errors.name && formik.touched.name ? <p>{formik.errors.name}</p> : null}
                                </div>
                                <div>
                                    <input className="input" type="email" placeholder="Enter your email" name="email" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                                    {formik.errors.email && formik.touched.email ? <p>{formik.errors.email}</p> : null}
                                </div>

                                <div>
                                    <input className="input" type="text" placeholder="Enter your Subject" name="subject" value={formik.values.subject} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                                    {formik.errors.subject && formik.touched.subject ? <p>{formik.errors.subject}</p> : null}
                                </div>

                                <div>
                                    <input className="input" type="password" placeholder="Enter your password" name="password" value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                                    {formik.errors.password && formik.touched.password ? <p>{formik.errors.password}</p> : null}
                                </div>
                                <div>
                                    <p className="paracheck"><input type="checkbox" className="check" />click if you are registering as a Teacher</p>
                                </div>
                                <div>
                                    <button className="student-botton" type="submit">CREATE ACCOUNT</button>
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
            <ToastContainer />
        </section>
    )
}
export default TeacherRegister;
