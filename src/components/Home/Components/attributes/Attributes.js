import "./Attributes.css";

import Img1 from "./images/img1.webp";
import Img2 from "./images/img2.webp";
import Img3 from "./images/img4.webp";

const Attributes = () => {

    return (<div className="attributes-main" >

        <div className="am-1" >
            <h4>We focus on one <span>impactful</span> lesson at a time</h4>
            <h2>Shaping the <span>future</span> of kids</h2>
        </div>

        <div className="am-2" >

            <div className="am-2-sub" >
                <img style={{ transform: "scale(0.9)", position: "relative", top: "20px" }} alt="attribute" src={Img1} />
                <h4>Practical Learning</h4>
                <p>I learn by doing</p>
            </div>

            <div className="am-2-sub" >
                <img style={{ transform: "scale(1.3)" }} alt="attribute" src={Img2} />
                <h4 style={{ position: "relative", top: "60px" }} >Freedom to Explore</h4>
                <p style={{ position: "relative", top: "60px" }}  >I discover things everyday</p>
            </div>

            <div className="am-2-sub" >
                <img alt="attribute" src={Img3} />
                <h4>Fun with purpose</h4>
                <p>Every activity helps me grow</p>
            </div>

        </div>

    </div>)

}

export default Attributes;