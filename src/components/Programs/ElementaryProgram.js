import { NavLink, useNavigate } from "react-router-dom";
import { useEffect } from "react";

import "./Program.css";
import "../Home/Components/attributes/Attributes.css"

import Navbar from "../Navbar/Navbar";
import Footer from "../Home/Components/footer/Footer";

const ElementaryProgram = () => {

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
    }, []);

    return (<>

        <Navbar />

        <div className="about-main">

            <div className="about-sec-1">

                <div className="about-s2-1">
                    <h1>The Elementary Program</h1>
                    <div>
                        <p style={{ fontWeight: "600", lineHeight: "25px" }}><span style={{ background: "#ff8843a5", paddingLeft: "5px" }}>Elementary children</span> are eager to understand the “why” behind everything. This program encourages critical thinking, problem-solving, and deeper intellectual exploration.</p>
                    </div>
                    <div className="about-points">
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Focus Areas:</span> Advanced mathematics, language, science, geography, history, arts, and cultural studies.</p>
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Montessori Materials:</span> Hands-on projects and research-based learning inspire children to think independently and connect ideas across subjects.</p>
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Environment: </span> Emphasis on teamwork, responsibility, and respect for others prepares children for real-world challenges. </p>
                    </div>
                    <p style={{ marginTop: "50px" }} >✨ The Elementary Program empowers children to become self-motivated learners, capable of independent thought, empathy, and a strong sense of responsibility.</p>
                    <button className="start-btn" onClick={() => document.getElementById("learn_more")?.scrollIntoView({ behavior: "smooth" })} >Enroll Now <i className="fa-solid fa-arrow-up"></i></button>
                </div>
                <div className="about-s2-2">
                    <div className="pi-elementary">

                    </div>
                </div>

            </div>

        </div>

        <Footer />

    </>)

}

export default ElementaryProgram;