import "./Project.css";
import { useState } from "react";
import Card from "./Card.jsx";

function Project() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [userName, setUserName] = useState("");

  const [input, setInput] = useState("");
  const [mssg, setMssg] = useState("");

  const handleInput = (event) => {
    setInput(event.target.value);
  };
  const handleMssg = (event) => {
    setMssg(event.target.value);
  };


  const handleLogin = () => {

    if (input === input && mssg === mssg) {
      setIsLoggedIn(true); 
      setUserName(input); 
      setInput("");
      setMssg("");
    } else {
      alert("Invalid username or password.");
      setInput("");
      setMssg("");
    }
  };

  if (isLoggedIn) {
    return (
      <div className="container">

        <div className="sepration"></div>
        <div className="mainImage"><img src="https://immilink.com/wp-content/uploads/2025/01/logo-4-1024x279.png" alt="Immilink Logo"></img></div>
        <div className="greet">

          <p>Welcome: {userName}</p>
        </div>
        <div className="hero">
          <div className="text">
            <h1>Smart Tools.</h1>
            <h1 style={{ color: " #2d4fc4" }}>Trusted Insights.</h1>
            <h1>Tailored Solutions.</h1>
            <h1 style={{ color: " #2d4fc4" }}>Navigate Immigration<img style={{ marginBottom: "17px", marginLeft: "10px" }} width={40} src="https://immilink.com/wp-content/uploads/2025/01/tagline-2.png" alt="Tagline"></img></h1>
            <div className="shortimages">
              <img width={230} src="https://immilink.com/wp-content/uploads/2025/03/google-play.png" alt="Google Play"></img>
              <img width={230} src="https://immilink.com/wp-content/uploads/2025/03/App-Store.png" alt="App Store"></img>
            </div>
          </div>
          <div className="image1">
            <img src="https://immilink.com/wp-content/uploads/2025/01/mobile-phone-1.png" alt="Mobile phone"></img>
          </div>
        </div>
        <div className="middle">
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
          <div className="footer-container">
            <div className="footer-section">
              <div className="footer-logo">
                <img src="https://immilink.com/wp-content/uploads/2025/01/footer-log-white-1024x310.png" alt="Footer Logo" />
              </div>
              <div className="draw">
                <p className="data">
                  <div>Join thousands of immigrants on</div>
                  <div>Immilink. Download the app for expert</div>
                  <div>connections, visa insights, and a</div>
                  <div>supportive immigrant network.</div>
                </p>
              </div>
            </div>
            <div className="footer-section contact">
              <h3>Contact us</h3>
              <p><i className="fa-solid fa-envelope"></i> <a href="mailto:support@immilink.com">support@immilink.com</a></p>
            </div>
            <div className="footer-section social">
              <h3>Social</h3>
              <div className="social-icons">
                <a href="#"><i className="fa-brands fa-youtube"></i></a>
                <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                <a href="#"><i className="fa-brands fa-instagram"></i></a>
                <a href="#"><i className="fa-brands fa-tiktok"></i></a>
                <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="font">© 2025 Immilink, Inc. All Rights Reserved. |
              <a href="#">Terms of Service</a> |
              <a href="#">Privacy Policy</a></p>
            <p className="font"><div className="fix">Immilink is not a law firm and does not provide legal advice.</div>
              <div>We connect users with immigration professionals who can assist with their specific needs.</div></p>
          </div>
        </footer>
      </div>
    );
  } else {

    return (
      <div className="container">
        <div className="middle">
          <div className="form">
            <h3 style={{ color: " #2d4fc4" }}>Login</h3>
            <label style={{ color: " #2d4fc4" }} htmlFor="user">Username:</label>
            <input height="true" placeholder="enter your user name" value={input} onChange={handleInput}></input>
            <br></br>
            <label style={{ color: " #2d4fc4" }} htmlFor="pass">Password:</label>
            <input id="input2" type="password" placeholder="enter your password" value={mssg} onChange={handleMssg}></input>
            <br></br>
            <button onClick={handleLogin}>Login</button>
            <p></p>
          </div>
        </div>
      </div>
    );
  }
}

export default Project;