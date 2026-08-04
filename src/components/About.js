import { Container, Row, Col, Card } from "react-bootstrap";
import "./About.css";
import Header from "../Header";
import { FaLaptopCode, FaUsers, FaAward, FaChalkboardTeacher } from "react-icons/fa";
import aboutImg from "../softech.jpeg";

function About() {
  return (
    <div>
      <Header />
      <div className="about-section text-light py-5">
        <Container>
          <Row className="align-items-center mb-5">
            {/* Left - Text */}
            <Col md={6} className="mb-4">
              <h1 className="fw-bold text-warning mb-3">About Us – Softech Infoways</h1>
              <p className="lead">
                At <strong>Softech Infoways</strong>, we believe that learning programming
                is not just about writing code — it’s about shaping ideas into reality.
                Our mission is to empower students and professionals with industry-ready
                coding skills through practical learning and real-world projects.
              </p>
              <p>
                We specialize in teaching programming languages like <b>C, C++, Java,
                Python, JavaScript, and React</b>, focusing on practical, project-based
                learning that ensures you not only understand concepts but can apply
                them confidently.
              </p>
            </Col>

            {/* Right - Image */}
            <Col md={6}>
              <img
                src={aboutImg}
                alt="About Softech Infoways"
                className="img-fluid rounded-4 shadow-lg border border-warning"
              />
            </Col>
          </Row>

          {/* Core Values / Highlights */}
          <Row className="text-center g-4 mb-5">
            <Col md={3}>
              <Card className="bg-dark text-light border-0 shadow-lg hover-card">
                <Card.Body>
                  <FaLaptopCode size={40} className="text-warning mb-3" />
                  <Card.Title>Hands-On Learning</Card.Title>
                  <Card.Text>
                    Practice coding through live projects, challenges, and real-world examples.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="bg-dark text-light border-0 shadow-lg hover-card">
                <Card.Body>
                  <FaChalkboardTeacher size={40} className="text-warning mb-3" />
                  <Card.Title>Expert Trainers</Card.Title>
                  <Card.Text>
                    Learn directly from experienced developers and passionate mentors.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="bg-dark text-light border-0 shadow-lg hover-card">
                <Card.Body>
                  <FaUsers size={40} className="text-warning mb-3" />
                  <Card.Title>Community Support</Card.Title>
                  <Card.Text>
                    Join a community of learners who support, share, and grow together.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="bg-dark text-light border-0 shadow-lg hover-card">
                <Card.Body>
                  <FaAward size={40} className="text-warning mb-3" />
                  <Card.Title>Career Growth</Card.Title>
                  <Card.Text>
                    Build your confidence, portfolio, and prepare for top IT opportunities.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Mission & Vision */}
          <Row className="my-5">
            <Col md={6}>
              <Card className="p-4 shadow-lg border-0 bg-light rounded-4">
                <Card.Body>
                  <Card.Title className="fw-bold text-primary">🎯 Our Mission</Card.Title>
                  <Card.Text>
                    To create a generation of confident, skilled programmers who can turn
                    ideas into impactful solutions — no matter their starting point.
                    Our courses are designed for both beginners and professionals,
                    ensuring growth at every level.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="p-4 shadow-lg border-0 bg-light rounded-4">
                <Card.Body>
                  <Card.Title className="fw-bold text-success">🚀 Our Vision</Card.Title>
                  <Card.Text>
                    To be recognized as one of the best programming training institutes,
                    where innovation, creativity, and learning meet to create tech leaders
                    of tomorrow.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Final Tagline */}
          <div className="text-center mt-5">
            <h3 className="fw-bold text-warning">💡 Think. Code. Create.</h3>
            <p className="text-light fs-5">
              Join <b>Softech Infoways</b> today — and take your first step toward becoming a coding professional.
            </p>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default About;
