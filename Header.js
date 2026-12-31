import React from "react";

function Header() {
    return (
        <>
            <header>
                <section className="header-content">
                    <div className="header-inner-content">
                        <h1>Hello,Vishnu Pandey!</h1>
                        <p>let,s take a tour of your attendence portal</p>
                    </div>
                </section>
            </header>
            <section className="second-content">
                <div className="hero-main">
                    <div className="writing-hero">
                        <h1>For Student</h1>
                        <p>Taking attendence make eaiser.register and upload your photo <br />to have hessle free experience and
                            recording your attendence</p>
                        <br />
                        <h1>For Teacher</h1>
                        <p>Taking attendence make eaiser.register and upload your photo to <br /> have hessle free experience and
                            recording your attendence</p>
                    </div>
                    <div className="img-hero">
                        <img src="https://cdni.iconscout.com/illustration/premium/thumb/online-attendance-7107957-5791782.png?f=webp" alt="" width="500px" height="500px" />
                    </div>
                </div>
                <div className="hero-bootom">
                    <button className="hero-btn">insight</button>
                    <h1>In Defth Attendence Analytics</h1>
                    <p>The time is now for the next step.we bring you the future of attendence <br /> recording</p>
                </div>
                <div className="hero-third">
                    <div className="third-inner">
                        <span className="icon-style"> <i className="fa-solid fa-gear"></i></span>
                        <h3 className="he1">Social Conversation</h3>
                        <p>Lorem ipsum dolor sit amet consectetur <br /> adipisicing elit. Dolorum, cum?</p>
                    </div>
                    <div className="third-inner">
                        <span className="icon-style"> <i className="fa-solid fa-star-of-life"></i></span>
                        <h3 className="he2">Analytics Attendence</h3>
                        <p>Lorem ipsum dolor sit amet consectetur <br /> adipisicing elit. Dolorum, cum?</p>
                    </div>
                    <div className="third-inner">
                        <span className="icon-style"><i className="fa-solid fa-shield"></i></span>
                        <h3 className="he3">Safty First</h3>
                        <p>Lorem ipsum dolor sit amet consectetur <br /> adipisicing elit. Dolorum, cum?</p>
                    </div>

                </div>
                {/* <div className="footer .footer-sec">
                    <div className="footer-content">
                        <p>© Lorem ipsum dolor sit amet.</p>
                    </div>
                    <div className="footer-link">
                        <ul>
                            <li onClick={() => navigate("/")}>Home</li>
                            <li onClick={() => navigate("/login")}>Login</li>
                            <li onClick={() => navigate("/StudentRegister")}>Register</li>
                        </ul>
                    </div>
                </div> */}
            </section>
        </>
    )
}
export default Header;


