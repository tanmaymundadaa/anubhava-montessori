import { NavLink } from "react-router-dom";

import "./Footer.css";

// Images
import Insta from "./images/instagram.png";
import Youtube from "./images/youtube.png";
import FB from "./images/facebook.png";

const Footer = () => {

    return (<footer className="footer-main">

        <div className="footer-sub" >

            {/* Above part */}

            <div className="footer-1">

                <div className="f1-sub" style={{ marginTop: "-10px" }} >
                    <h2 style={{ fontFamily: '"DM Serif Display", sans-serif', letterSpacing: "2px", fontSize: "31px" }} >ANUBHAVA MONTESSORI<span style={{ color: "#ff8943" }}>.</span></h2>
                    <p className="footer-discription" >We are is a child-centered learning <br /> space that inspires creativity, <br />independence, and holistic growth.</p>
                </div>
                <div className="f1-sub" style={{ marginLeft: "15%" }} >
                    <h2>Programs</h2>
                    <p className="f1-list">
                        <NavLink className={"f1-spans"} to="/about-us" >Toddler Program</NavLink>
                        <NavLink className={"f1-spans"} to="/contact" >Primary Program</NavLink>
                        <NavLink className={"f1-spans"} to="/enroll-now" >Elementary Program</NavLink>
                    </p>
                </div>
                <div className="f1-sub" >
                    <h2>Pages</h2>
                    <p className="f1-list">
                        <NavLink className={"f1-spans"} to="/" >Home</NavLink>
                        <NavLink className={"f1-spans"} to="/about-us" >About us</NavLink>
                        <NavLink className={"f1-spans"} to="/contact" >Contact us</NavLink>
                        <NavLink className={"f1-spans"} to="/enroll-now" >Gallery</NavLink>
                    </p>
                </div>
                <div className="f1-sub" >
                    <h2>Socials</h2>
                    <p className="f1-list">
                        <NavLink className={"socials-links"} to="/" ><i class="fa-brands fa-instagram glass-box"></i><span>@anubhava_montessori</span></NavLink>
                        <NavLink className={"socials-links"} to="/" ><i className="fa-brands fa-youtube glass-box" /><span>Anubhava Montessori</span></NavLink>
                        <NavLink className={"socials-links"} to="/" ><i className="fa-brands fa-facebook-f glass-box"></i><span>Anubhava Montessori</span></NavLink>
                    </p>
                </div>

            </div>

            <hr style={{ width: "100%", margin: "50px auto", marginBottom: "20px", height: "0.1px", background: "#fff", border: "none" }} />

            {/* Below part */}
            <div className="footer-2">

                <div className="f2-sub" style={{ textAlign: "left" }}>
                    <NavLink className={"f2-links"}><span style={{ fontWeight: "300" }}>Privacy Policy</span></NavLink>
                    <NavLink className={"f2-links"}><span style={{ fontWeight: "300" }}>Terms of Use</span></NavLink>
                </div>

                <div className="f2-sub" >
                    <p style={{ color: "#ff8943" }}><span style={{ fontWeight: "300", color: "#fff" }}>Developed by </span>Digify Media</p>
                </div>

                <div className="f2-sub" style={{ textAlign: "right" }}>
                    <p>Anubhava Montessori | <span style={{ fontWeight: "300" }}>All Rights Reserved</span></p>
                </div>

            </div>

        </div>

    </footer>)

}

export default Footer;