import { NavLink, useNavigate } from "react-router-dom";
import { useEffect } from "react";

import "./Program.css";
import "../Home/Components/attributes/Attributes.css"

import Navbar from "../Navbar/Navbar";
import Footer from "../Home/Components/footer/Footer";

const ToddlerProgram = () => {

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
    }, []);

    return (<>

        <Navbar />

        <div className="about-main">

            <div className="about-sec-1">

                <div className="about-s2-1">
                    <h1>The Toddler Program</h1>
                    <div>
                        <p style={{ fontWeight: "600", lineHeight: "25px" }}><span style={{ background: "#ff8843a5", paddingLeft: "5px" }}>At this stage,</span> children are full of curiosity, energy, and a natural desire to explore the world around them. Our Montessori Toddler Program provides a safe, nurturing, and carefully prepared environment where little ones begin their journey of independence.</p>
                    </div>
                    <div className="about-points">
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Focus Areas:</span> Language development, motor skills, social interaction, early independence (feeding, dressing, toileting).</p>
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Montessori Materials:</span> Specially designed hands-on activities that allow toddlers to practice coordination, concentration, and decision-making. </p>
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Environment: </span> Calm, child-centered classrooms encourage freedom within limits, fostering confidence and self-expression. </p>
                    </div>
                    <p style={{marginTop:"50px"}} >✨ Here, your toddler takes the first steps towards becoming an independent learner, while developing trust, security, and joy in learning</p>
                    <button className="start-btn" onClick={() => document.getElementById("learn_more")?.scrollIntoView({ behavior: "smooth" })} >Enroll Now <i className="fa-solid fa-arrow-up"></i></button>
                </div>
                <div className="about-s2-2">
                    <div className="pi-toddler">

                    </div>
                </div>

            </div>

        </div>

        <Footer />

    </>)

}

export default ToddlerProgram;