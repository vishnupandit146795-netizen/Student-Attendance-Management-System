import React from "react";
import ChangeImage from "./Modal/ChangeImage";
import ChangeProfile from "./Modal/ChangeProfile"
import { useDispatch, useSelector } from "react-redux";
import { openUdateProfileModal } from "../Redux/Action/ModalAction"
import { openChangeProfileImage } from "../Redux/Action/ModalAction"

function Profile() {
    let show = useSelector(state => state.modalReducer)
    let dispatch = useDispatch()

    let handleOpen = () => {
        dispatch(openUdateProfileModal())
    }
    let handleImageOpen = () => {
        dispatch(openChangeProfileImage())
    }
    return (
        <section style={{ display: show.profile ? "block" : "none" }} className="modal-login">

            <div className="outer-content">
                <div className="student-content">
                    <h1>Take a Look at <br /> Your Profile</h1>
                    <p>A short description of your profile</p>
                    <div className="form">
                        <div className="inner-profile-content">
                            <div className="profile-look">
                                <img data-bs-target="#myModal2" data-bs-toggle="modal" src="https://www.shutterstock.com/image-photo/portrait-cute-kid-boy-four-260nw-193469120.jpg" width="80px" height="100px" onClick={() => handleImageOpen()} />
                            </div>
                            <div className="para-con">
                                <div>
                                    <span>77.88%</span>
                                    <p>Attendence</p></div>
                                <div>
                                    <div>
                                        <button style={{color:"white", background :"red"}} className="btn-logout">Logout</button>
                                    </div>
                                    <button className="btn-class">class</button><br />
                                    <button className="btn-logout">Logout</button>
                                </div>
                            </div>
                            <div>
                                <h4>Vishnu ,<span>A3</span> <i class="fa-solid fa-gear" data-bs-target="#myModal" data-bs-toggle="modal" onClick={() => handleOpen()}></i></h4>
                            </div>
                            <div>
                                <p>16576576</p>
                                <p>TY</p>
                                <p>CSE student</p>
                                <p>collage name other</p>
                            </div>
                            <hr />
                            <div >
                                <p>lorem hfukf yuguyfuf ugiuguyu ugigugu giigu yugyuu</p>
                                <p className="profile-footer"><span>total attendance</span></p>
                            </div>


                        </div>
                    </div>
                </div>
                <div>

                </div>
            </div>
            <div className=" bottem-content">

            </div>
            <ChangeProfile />
            <ChangeImage />
        </section>


    )
}
export default Profile;