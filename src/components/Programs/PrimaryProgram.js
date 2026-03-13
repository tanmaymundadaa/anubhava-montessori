import { NavLink, useNavigate } from "react-router-dom";
import { useEffect } from "react";

import "./Program.css";
import "../Home/Components/attributes/Attributes.css"

import Navbar from "../Navbar/Navbar";
import Footer from "../Home/Components/footer/Footer";

const PrimaryProgram = () => {

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
    }, []);

    return (<>

        <Navbar />

        <div className="about-main">

            <div className="about-sec-1">

                <div className="about-s2-1">
                    <h1>The Primary Program</h1>
                    <div>
                        <p style={{ fontWeight: "600", lineHeight: "25px" }}><span style={{ background: "#ff8843a5", paddingLeft: "5px" }}>The Primary years are a period of rapid growth and imagination.</span>  Children in this stage absorb knowledge effortlessly and thrive in environments that encourage exploration.</p>
                    </div>
                    <div className="about-points">
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Focus Areas:</span> Practical life skills, sensorial exploration, early mathematics, language, and cultural studies.</p>
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Montessori Materials:</span>  Children learn through doing—pouring, sorting, counting, reading, and creating—all at their own pace.</p>
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Environment: </span> Mixed-age classrooms help children build empathy, leadership, and cooperation. </p>
                    </div>
                    <p style={{ marginTop: "50px" }} >✨  Our Primary Program builds a strong academic foundation while nurturing creativity, independence, and a love for learning that lasts a lifetime.</p>
                    <button className="start-btn" onClick={() => document.getElementById("learn_more")?.scrollIntoView({ behavior: "smooth" })} >Enroll Now <i className="fa-solid fa-arrow-up"></i></button>
                </div>
                <div className="about-s2-2">
                    <div className="pi-primary">

                    </div>
                </div>

            </div>

        </div>

        <Footer />

    </>)

}

export default PrimaryProgram;