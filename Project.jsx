import { useState, useEffect, use } from "react";
import Card from "./Card.jsx";
function Project() {
    let [data, setData] = useState([]);
    let [input, setInput] = useState("");
    let [mssg, setMssg] = useState("");

    let handleInput = (event) => {
        setInput(event.target.value);
    }
    let handleMssg = (event) => {
        setMssg(event.target.value);
    }

    let update = () => {
        let DATA = {
            UserName: input,
            Password: mssg,
        }
        setData([...data, DATA]);
    }
    let submit = () => {
        return "Form Submitted";
    }

    return (
        <div className="container">
            <div className="sepration"></div>
            <div className="mainImage"><img src="https://immilink.com/wp-content/uploads/2025/01/logo-4-1024x279.png"></img></div>
            <div className="greet">
                <ul>
                    {
                        data.map((ans, index) => (<li>Welcome:{ans.UserName}</li>))
                    }
                </ul>
            </div>
            <div className="hero">
                <div className="text">
                    <h1>Smart Tools.</h1>
                    <h1 style={{ color: "blueviolet" }}>Trusted Insights.</h1>
                    <h1>Tailored Solutions.</h1>
                    <h1 style={{ color: "blueviolet" }}>Navigate Immigration</h1>
                    <div className="shortimages">
                        <img width={230} src="https://immilink.com/wp-content/uploads/2025/03/google-play.png"></img>
                        <img width={230} src="https://immilink.com/wp-content/uploads/2025/03/App-Store.png"></img>
                    </div>

                </div>
                <div className="image1">
                    <img src="https://immilink.com/wp-content/uploads/2025/01/mobile-phone-1.png"></img>
                </div>

            </div>
            <div className="middle">
                <div className="form">
                    <h3 style={{ color: "blueviolet" }}>Login</h3>
                    <label style={{ color: "blueviolet" }} for="user">UserName:</label>
                    <input height placeholder="enter your user name" value={input} onChange={handleInput}></input>
                    <br></br>
                    <label style={{ color: "blueviolet" }} for="pass">Password:</label>
                    <input type="password" placeholder="enter your password" value={mssg} onChange={handleMssg}></input>
                    <br></br>
                    <button onClick={update}>Login</button>
                    <p></p>
                </div>
                <div className="card-container">
                    <Card image={"https://immilink.com/wp-content/uploads/2025/01/Visa-Specific-Communities-1.png"} title={"Visa-Specific Communities"} info={"Connect with other immigrants on similar paths and find encouragement, advice, and suppport."} />
                    <Card image={"https://immilink.com/wp-content/uploads/2025/01/Immi-AI-1.png"} title={"Immi AI"} info={"Utilize Immi, our free immigration chatbot that offers guidance, answers, and resources tailored to your needs."} />
                    <Card image={"https://immilink.com/wp-content/uploads/2025/01/Expert-Insights-1.png"} title={"Expert Insights"} info={"Follow industry experts and fellow immigrants to make informed decisions and be in the know."} />
                    <Card image={"https://immilink.com/wp-content/uploads/2025/01/Trusted-Services-1.png"} title={"Trusted Services"} info={"Schedule a free US visa strategy session and connect to our exclusive network of service providers."} />
                </div>

            </div>

            <div className="lowerMain">
                <div className="lowerImage">
                    <p className="text1">Unlock Your U.S. Visa Options</p>
                    <div className="line1"></div>
                    <div className="line2"></div>
                    <div className="text2">Navigate your immigration options with confidence</div>
                    <div className="text2">through immilink’s all-in-one platform.</div>
                    <button className="btn">Download immilinks</button>
                </div>
            </div>
            <footer>
                <div class="footer-container">

                    <div class="footer-section">
                        <div class="footer-logo ">
                            <img src="https://immilink.com/wp-content/uploads/2025/01/footer-log-white-1024x310.png" alt="Logo" />

                        </div>
                        <p className="data">
                            <div>Join thousands of immigrants on</div>
                            <div>Immilink. Download the app for expert</div>
                            <div>connections, visa insights, and a</div>
                            <div>supportive immigrant network.</div>
                        </p>
                    </div>

                    <div class="footer-section contact">
                        <h3>Contact us</h3>
                        <p><i class="fa-solid fa-envelope"></i> <a href="mailto:support@immilink.com">support@immilink.com</a></p>
                    </div>

                    <div class="footer-section social">
                        <h3>Social</h3>
                        <div class="social-icons">
                            <a href="#"><i class="fa-brands fa-youtube"></i></a>
                            <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
                            <a href="#"><i class="fa-brands fa-linkedin-in"></i></a>
                            <a href="#"><i class="fa-brands fa-instagram"></i></a>
                            <a href="#"><i class="fa-brands fa-tiktok"></i></a>
                            <a href="#"><i class="fa-brands fa-x-twitter"></i></a>
                        </div>
                    </div>
                </div>

                <div class="footer-bottom">
                    <p>© 2025 Immilink, Inc. All Rights Reserved. |
                        <a href="#">Terms of Service</a> |
                        <a href="#">Privacy Policy</a></p>
                    <p><div>Immilink is not a law firm and does not provide legal advice.</div>
                        <div>We connect users with immigration professionals who can assist with their specific needs.</div></p>
                </div>
            </footer>

        </div>);


}
export default Project