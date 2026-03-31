import { useEffect } from "react";
import "./Montessori.css";

import Navbar from "../Navbar/Navbar";
import Footer from "../Home/Components/footer/Footer";

const Montessori = () => {

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
    }, []);

    return (<>

        <Navbar />

        <div className="montessori-training-main">
            <h2 className="am-h2">Montessori <span>Training</span></h2>

            <div className="training-intro">
                <div className="quote-box">
                    <h1>AMI Teacher Training</h1>
                    <p>
                        The Association Montessori Internationale affiliates training centres throughout the world.
                        These centres offer AMI diploma courses that are recognised internationally for their quality and authenticity.
                    </p>
                </div>
            </div>

            <div className="training-content">
                <div className="levels-section">
                    <h3>The courses offered by the Association Montessori Internationale prepare adults to work with children at the following levels:</h3>
                    <ul className="levels-list">
                        <li>Assistants to Infancy (0-3 years)</li>
                        <li>Primary (3-6 years)</li>
                        <li>Elementary (6-12 years)</li>
                        <li>Erd Kinder (12-18 years)</li>
                    </ul>
                </div>

                <div className="centres-section">
                    <h2 className="section-title">Training Centres in <span>India</span></h2>
                    <div className="links-grid">
                        <a href="http://montessorihyderabad.org/" target="_blank" rel="noreferrer" className="centre-link">
                            http://montessorihyderabad.org/
                        </a>
                        <a href="https://montessori-mumbai.org/" target="_blank" rel="noreferrer" className="centre-link">
                            https://montessori-mumbai.org/
                        </a>
                        <a href="http://www.navadisha.org/" target="_blank" rel="noreferrer" className="centre-link">
                            http://www.navadisha.org/
                        </a>
                        <a href="https://montessoribangalore.org/" target="_blank" rel="noreferrer" className="centre-link">
                            https://montessoribangalore.org/
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <Footer />

    </>)
}

export default Montessori;
