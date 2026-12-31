import React from "react";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { closeMarkedModal } from "../Redux/Action/ModalAction"
import { useDispatch, useSelector } from "react-redux";
import { markedAttendenceData } from "../Redux/Action/markedAttedencAction"

function MarkedAttendence() {
  useSelector(state => state.markedAttendenceReducer)
  console.log("")
  let mark = useSelector(state => state.modalReducer)
  let dispatch = useDispatch()
  console.log("mark", mark)

  const initialValues = {
    date: new Date().toISOString().split('T')[0],
    day: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
    name: '',
    status: '',
  };

  const onSubmit = (values, { setSubmitting, resetForm }) => {
    console.log(values);
    dispatch(markedAttendenceData(values))
    setSubmitting(false);
    resetForm()
  };

  return (
    <section style={{ display: mark.MarkedAttendence ? "block" : "none" }} className="modal-8 ">
      <Formik initialValues={initialValues} onSubmit={onSubmit}>
        {({ isSubmitting }) => (
          <Form className="attendance-form mark-a">
            <div>
              <span className="mark-cross" onClick={() => dispatch(closeMarkedModal())}>&times;</span>
            </div>
            <div className="form-group">
              <label>Date:</label>
              <Field type="date" name="date" readOnly className="form-control" />
            </div>
            <div className="form-group">
              <label>Day:</label>
              <Field type="text" name="day" readOnly className="form-control" />
            </div>

            <div className="form-group">
              <label>Name:</label>
              <Field type="text" name="name" className="form-control" placeholder="Enter your name" required />
              <ErrorMessage name="name" component="div" className="error-message" />
            </div>
            <div className="form-group">
              <label>Status:</label>
              <Field as="select" name="status" className="form-control">
                <option value="">Select Status</option>
                <option value="present">Present</option>
                <option value="absent">Absent</option>
                <option value="late">Late</option>
              </Field>
              <ErrorMessage name="status" component="div" className="error-message" />
            </div>
            <button type="submit" disabled={isSubmitting} className="btn-submit">
              Mark Attendance
            </button>
          </Form>
        )}
      </Formik>
    </section>
  )
}
export default MarkedAttendence;