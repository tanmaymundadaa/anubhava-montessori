import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';

import { NavLink } from "react-router-dom";

import "./About.css";
import "../Home/Components/attributes/Attributes.css"

import Navbar from "../Navbar/Navbar";
import Footer from "../Home/Components/footer/Footer";

// Images
import Img1 from "./images/20.webp";
import Img2 from "./images/21.webp";
import Img3 from "./images/22.webp";
import Img4 from "./images/23.webp";
import Img5 from "./images/24.webp";
import UserIcon from "./images/userIcon.webp";

import Female from "./images/4.png";
import Male from "./images/3.png";

const About = () => {


    const reviews = [
        {
            name: 'Priyanka Dangayach',
            // designation: 'CEO, ABC Company',
            comment: 'At Anubhava montessori- House of children, kids are having a great learning experience with personal attentions given to everyone. Each kid is focused and developed accordingly to his capacity. The care and comfort given in school is amazing.',
            image: Female
        },
        {
            name: 'Maharsh Jain',
            // designation: 'CEO, ABC Company',
            comment: 'My son Maharsh studied in Anubhva Montessori House Of Children,he studied jus for a year n I felt a great change in him he became alert, started learning from every small thing started doing his work by himself at such an early age.Montessori is definitely the best education n AHMOC is the best Montessori with a very loving n caring faculty. The faculty is so good that your child would never forget them. Happy and lucky to be a part of this school.',
            image: Male
        },
        {
            name: 'Laila Lalani',
            // designation: 'CTO, XYZ Company',
            comment: 'For us it’s 4.5 star rating.My daughter has been going to Anubhava for more than 2 yrs .This is the best school in that area .She loves to go to Anubhava and does not want to miss a single day.Ms Varsha,Ms khudsia and other teachers are creative and dedicated.',
            image: Female
        },
        {
            name: 'Basanth Agarwal',
            // designation: 'CTO, XYZ Company',
            comment: 'My daughter Pratiti is studying in Anubhava Montessori School.. we are very happy by the way she is learning new things. Education pattern is unique and every child gets attention and independence .. what is required in pre-school. We rate as best pre-school in Hyderabad.',
            image: Male
        },
        {
            name: 'Dr Sosan Fatima',
            // designation: 'CTO, XYZ Company',
            comment: 'What a lovely concept… this school has everything a child needs in their lives. I m blessed to have some amazing teachers that nurture the children in the best way possible. I m glad that Aqsa is part of it. Shout out to Ms Khudsia and Ms Varsha (teachers) for their extraordinary dedication and commitment towards teaching the children.',
            image: Female
        },
        {
            name: 'Shweta Agarwal',
            // designation: 'CTO, XYZ Company',
            comment: 'The name Anubhava says it all. The plethora of activities, lovingness and willingness of child towards expirencing it. Ms Varsha Agarwal has created the best montessori atmosphere and her humbleness will definetly gets imbibed in our children. Love the place and lucky to be the part of the school.',
            image: Female
        },
        {
            name: 'Sai Saraswathi Pilli',
            // designation: 'CTO, XYZ Company',
            comment: 'We are delighted that we found a school like Anubhava where education is not mere input of facts but a blend of nourishing children with exceptional love, care and teaching day to day life skills with independent decision making too...',
            image: Male
        },
        {
            name: 'Sakina Fatima',
            // designation: 'CTO, XYZ Company',
            comment: 'We are glad to have our Son enrolled with Anubhava. The kind of Love and Support the children get here is exceptional. With the teaching methods they use, the child will get strong conceptually which will pave a much better understanding of subjects in future for them.',
            image: Female
        },
        // more reviews
    ];

    return (<>

        <Navbar />

        <div className="about-main">

            <div className="about-sec-1">

                <div className="about-s2-1">
                    <h1>The Anubhava Story</h1>
                    <div>
                        <p style={{ fontWeight: "600", lineHeight: "25px" }}><span style={{ background: "#ff8843a5", paddingLeft: "5px" }}>At Anubhava Montessori,</span> we believe that education is not just about academics but about nurturing the whole child. Rooted in the vision of Dr. Maria Montessori, our school was founded in [Year of Establishment] with the mission to create a safe, inspiring, and enriching environment for children to explore, discover, and grow.</p>
                        <p style={{ fontWeight: "600", lineHeight: "25px" }}><span style={{ background: "#ff8843a5", paddingLeft: "5px" }}>Located in [City/Area Name],</span> our campus has been thoughtfully designed to provide children with a balance of structured learning and creative freedom. From the moment a child steps into our environment, they are encouraged to develop independence, confidence, and a deep love for learning.</p>
                        <p style={{ fontWeight: "600", lineHeight: "25px" }}><span style={{ background: "#ff8843a5", paddingLeft: "5px" }}>Anubhava began as a small initiative by [Founder’s Name(s)],</span> driven by the passion to bring authentic Montessori education to the community. Over the years, it has grown into a nurturing space trusted by parents for its holistic approach, blending traditional Montessori principles with modern educational insights.</p>
                    </div>
                    <div className="about-points">
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Child-Centered Learning</span> – Personalized education where each child learns at their own pace.</p>
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Authentic Montessori Materials</span> – Hands-on tools that make abstract concepts easy to understand. </p>
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Holistic Development</span> – Equal focus on academics, creativity, emotional well-being, and social skills. </p>
                        <p><i className="fa-solid fa-chevron-right"></i> <span>Prepared Environment</span> – Classrooms designed to encourage collaboration, exploration, and discovery.</p>
                    </div>

                </div>
                <div className="about-s2-2">
                    <div className="about-img">

                    </div>
                </div>

            </div>

            <div className="attributes-main" >

                <div className="am-1" >
                    <h4>Where everyday is a new <span>Adventure</span></h4>
                    <h2>Our set of <span>Activities</span></h2>
                </div>

                <div className="services-2">

                    <div className="services-2-sub scale-1" style={{ backgroundImage: `url(${Img1})` }} >
                        <h4 style={{ textAlign: "center", marginLeft: "0" }} >Practical <br /> <span>Exercises</span></h4>
                    </div>
                    <div className="services-2-sub scale-1" style={{ backgroundImage: `url(${Img2})` }} >
                        <h4 style={{ textAlign: "center", marginLeft: "0" }} >Sensorial <br /> <span>Exercises</span></h4>
                    </div>
                    <div className="services-2-sub scale-1" style={{ backgroundImage: `url(${Img3})` }} >
                        <h4 style={{ textAlign: "center", marginLeft: "0" }} >Mathematics <br /> <span>Exercises</span></h4>
                    </div>

                </div>

                <div className="services-2" style={{ justifyContent: "center", marginTop: "50px" }}>

                    <div className="services-2-sub scale-1" style={{ backgroundImage: `url(${Img4})`, marginRight: "20px" }} >
                        <h4 style={{ textAlign: "center", marginLeft: "0" }} >Language <br /> <span>Exercises</span></h4>
                    </div>
                    <div className="services-2-sub scale-1" style={{ backgroundImage: `url(${Img5})`, marginLeft: "20px" }} >
                        <h4 style={{ textAlign: "center", marginLeft: "0" }} >Cultural <br /> <span>Exercises</span></h4>
                    </div>

                </div>

            </div>

            <div className="attributes-main" style={{ marginTop: "80px" }} >

                <div className="am-1" >
                    <h4>A family of trained <span>Montessori Educators</span></h4>
                    <h2>Our <span>Guides</span> who inspire</h2>
                </div>

                <div className="about-cards-div" >

                    <NavLink to="about/team" className="about-cards" >
                        <img alt="attribute" src={UserIcon} />
                        <h4>Name</h4>
                        <p>Designation</p>
                    </NavLink>

                    <NavLink to="about/team" className="about-cards" >
                        <img alt="attribute" src={UserIcon} />
                        <h4>Name</h4>
                        <p>Designation</p>
                    </NavLink>

                    <NavLink to="about/team" className="about-cards" >
                        <img alt="attribute" src={UserIcon} />
                        <h4>Name</h4>
                        <p>Designation</p>
                    </NavLink>

                    <NavLink to="about/team" className="about-cards" >
                        <img alt="attribute" src={UserIcon} />
                        <h4>Name</h4>
                        <p>Designation</p>
                    </NavLink>

                    <NavLink to="about/team" className="about-cards" >
                        <img alt="attribute" src={UserIcon} />
                        <h4>Name</h4>
                        <p>Designation</p>
                    </NavLink>

                    <NavLink to="about/team" className="about-cards" >
                        <img alt="attribute" src={UserIcon} />
                        <h4>Name</h4>
                        <p>Designation</p>
                    </NavLink>

                </div>

            </div>

            <div className="about-others">

                <div className="am-1" >
                    <h4>Real <span>stories</span> of joy, growth & learning</h4>
                    <h2>Here's what <span style={{ color: "#fff" }}>Parents</span> say</h2>
                </div>

                <div className="testimonialDiv" >
                    <Slider
                        dots={true}
                        infinite={true}
                        speed={500}
                        slidesToShow={1}
                        slidesToScroll={1}
                        autoplay={true}
                        autoplaySpeed={5000}
                        cssEase={'linear'}
                        arrows={false}
                    >
                        {reviews.map((review, index) => (
                            <div key={index}>
                                <div className="client-image">
                                    <img src={review.image} alt={""} />
                                </div>
                                <div className="client-name"><p style={{ textAlign: "center" }}>{review.name}</p></div>
                                <div className="client-designation">{review.designation}</div>
                                <div className="client-comment">{review.comment}</div>
                            </div>
                        ))}
                    </Slider>
                </div>

            </div>

        </div>

        <Footer />

    </>)

}

export default About;