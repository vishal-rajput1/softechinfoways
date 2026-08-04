import { Carousel, Button } from "react-bootstrap";
import computer from "../computer10.jpg.png";
import computer2 from "../computer3.jpg";
import computer3 from "../computer7.webp";
import computer4 from "../computer2.jpg";
import { useNavigate } from "react-router-dom";
import "./Slider.css";

function Slider1() {
  const navigate = useNavigate();

  const handleSubmit = () => navigate("/Contact");
  const handleAbout = () => navigate("/About");

  return (
    <div className="slider-container">
      {/* <h1 className="welcome-heading text-start ps-4">
        Welcome to <span className="highlight-text">Softech Infoways</span>
      </h1> */}

      <Carousel fade interval={3500} className="custom-carousel">
        <Carousel.Item>
          <img className="d-block w-100 slider-img" src={computer2} alt="First slide" />
          <div className="overlay"></div>
          <Carousel.Caption className="text-start left-caption">
            <h3>Learn Coding With Confidence</h3>
            <p>
              “This institute transformed my coding skills completely! — <strong>Ravi Sharma</strong>”
            </p>
            <Button variant="warning" className="slider-btn" onClick={handleSubmit}>
              Join Now
            </Button>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100 slider-img" src={computer} alt="Second slide" />
          <div className="overlay"></div>
          <Carousel.Caption className="text-start left-caption">
            <h3>Expert Trainers</h3>
            <p>
              “The mentors here explain concepts so clearly — coding feels easy! — <strong>Neha Gupta</strong>”
            </p>
            <Button variant="warning" className="slider-btn" onClick={handleAbout}>
              Know More
            </Button>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100 slider-img" src={computer3} alt="Third slide" />
          <div className="overlay"></div>
          <Carousel.Caption className="text-start left-caption">
            <h3>Practical Learning</h3>
            <p>
              “Working on live projects boosted my confidence! — <strong>Arjun Patel</strong>”
            </p>
            <Button variant="warning" className="slider-btn" onClick={handleSubmit}>
              Get Started
            </Button>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100 slider-img" src={computer4} alt="Fourth slide" />
          <div className="overlay"></div>
          <Carousel.Caption className="text-start left-caption">
            <h3>Bright Future Awaits</h3>
            <p>
              “Got my first job in tech thanks to Softech Infoways! — <strong>Priya Mehta</strong>”
            </p>
            <Button variant="warning" className="slider-btn" onClick={handleSubmit}>
              Join Courses
            </Button>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}

export default Slider1;
