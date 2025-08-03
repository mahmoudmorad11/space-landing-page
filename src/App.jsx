import About from "./components/About/About.jsx";
import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import "./mediaQueries.css";
import "./App.css";

function App() {
  return (
    <div className="app">
      <video
        className="back-vid"
        autoPlay
        loop
        muted
        playsInline
        src="./assets/videos/galaxy.mp4"
      ></video>
      <div className="cover"></div>
      <Header />
      <Hero />
      <About />
    </div>
  );
}

export default App;
