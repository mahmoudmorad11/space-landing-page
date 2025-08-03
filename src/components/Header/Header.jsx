import logo from "../../../assets/miladicode.png";
import blackhole_video from "../../../assets/videos/blackhole.mp4";
import "./Header.css";
import "boxicons";

const Header = () => {
  return (
    <>
      <header>
        <div className="left">
          <img src={logo} alt="" />
          <h2>
            <span style={{ color: "#72a1de" }}>Mahmoud</span> Morad
          </h2>
        </div>

        <ul>
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">Services</a>
          </li>
          <li>
            <a href="#">About Us</a>
          </li>
        </ul>

        <div className="box-icons">
          <p>
            <box-icon
              type="logo"
              name="facebook-circle"
              color="white"
              size="20px"
            ></box-icon>
          </p>
          <p>
            <box-icon
              type="logo"
              name="instagram-alt"
              color="white"
              size="20px"
            ></box-icon>
          </p>
          <p>
            <box-icon
              type="logo"
              name="github"
              color="white"
              size="20px"
            ></box-icon>
          </p>
        </div>
      </header>
      <div className="blackhole-box">
        <video autoPlay loop muted playsInline src={blackhole_video}></video>
      </div>
    </>
  );
};
export default Header;
