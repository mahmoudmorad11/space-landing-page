import "boxicons";
import "./Hero.css";
import astro_img from "../../../assets/astronaut.png";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-info">
        <div className="title">
          <box-icon color="#72a1de" type="logo" name="sketch"></box-icon>
          Front-end Developer Portfolio
        </div>
        <h1>
          Providing <span className="gradient">The Best</span> Project{" "}
          <span className="gradient">Experience</span>
        </h1>
        <p style={{ textTransform: "capitalize" }}>
          I'm a front-end developer with experience in websites, software
          developement. Check out my projects and skills.
        </p>
        <button>
          {/* <box-icon name="send" type="logo" /> */}
          Contact Me
        </button>
      </div>
      <img className="astro-img" src={astro_img} alt="astronaut image" />
    </section>
  );
};
export default Hero;
