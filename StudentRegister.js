import { useFormik } from "formik";
import React from "react";
import { StudentSchema } from "./Modal/Schema/SchemaValiadion";
import { useDispatch, useSelector } from "react-redux";
import { handleApi } from "../Redux/Action/studentAction";
import { toast, ToastContainer } from "react-toastify"

function StudentRegister() {
     useSelector((state) => state.studentReducer)
    let dispatch = useDispatch()
    let initialValues = {
        name: "",
        email: "",
        class: "",
        batch: "",
        year: "",
        password: ""
    }
    let formik = useFormik({
        initialValues: initialValues,
        onSubmit: (values, { resetForm }) => {
               console.log(values)
           toast.success("Registration Successfuly")
            dispatch(handleApi(values))
            resetForm();
        },
        validationSchema: StudentSchema,
    })
    return (
        <section>
            <div className="outer-content">
                <div className="student-content">
                    <h1>Create an <br /> account for Student</h1>
                    <p>Please fill in your appropriate detail to <br />register yourself in the attendence portal</p>
                    <div className="form">
                        <form onSubmit={formik.handleSubmit}>
                            <div className="inner-form">
                                <h4>Fill your details</h4>
                                {/* <div className="togle">
                                <i class="fa-solid fa-xmark"></i>
                                </div> */}
                                <div>
                                    <input className="input" type="text" placeholder="Enter your name" name="name" value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                                    {formik.errors.name && formik.touched.name ? <p>{formik.errors.name}</p> : null}

                                </div>
                                <div>
                                    <input className="input" type="email" placeholder="Enter your email" name="email" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                                    {formik.errors.email && formik.touched.email ? <p>{formik.errors.email}</p> : null}

                                </div>
                                <div>
                                    <select name="class" id="class" value={formik.values.class} onChange={formik.handleChange} onBlur={formik.handleBlur}   >
                                        <option value="">Enter your class</option>
                                        <option value="A">A</option>
                                        <option value="B">B</option>
                                        <option value="C">C</option>
                                        <option value="D">D</option>
                                        <option value="E">E</option>
                                    </select>
                                </div>
                                <div>
                                    <input className="input" type="text" placeholder="Enter your Batch" name="batch" value={formik.values.batch} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                                    {formik.errors.batch && formik.touched.batch ? <p>{formik.errors.batch}</p> : null}

                                </div>
                                <div>
                                    <select name="year" id="year" value={formik.values.year} onChange={formik.handleChange} onBlur={formik.handleBlur} >
                                        <option value="2000">Enter your year</option>
                                        <option value="2001">2001</option>
                                        <option value="2003">2003</option>
                                        <option value="2004">2004</option>
                                        <option value="2005">2005</option>
                                    </select> 
                               </div>
                                <div>
                                    <input className="input" type="password" placeholder="Enter your password" name="password" value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                                    {formik.errors.password && formik.touched.password ? <p>{formik.errors.password}</p> : null}

                                </div>
                                <div>
                                    <p className="paracheck"><input type="checkbox" className="check" onChange={formik.handleChange} onBlur={formik.handleBlur} required />click if you are registering as a Student</p>
                                </div>
                                <div>
                                    <button className="student-botton" type="Submit">CREATE ACCOUNT</button>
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
           />
        </section>
    )
}
export default StudentRegister;
