import { Container, Row, Col, Card, Button } from "react-bootstrap";
import cppImage1 from "../cplus.png";
import cppImage2 from "../cplus1.webp";
import cppImage3 from "../cplus2.webp";
import { useNavigate } from "react-router-dom";
import Header from "../Header";

function CplusDetails() {
  let navigate = useNavigate();
  function handleSubmit()
  {
   navigate('/Contact')
  }
  return (
    <div>
      <Header/>
    <Container className="py-5">
      {/* Header Section */}
      <Row className="mb-5 text-center">
        <Col>
          <h1 className="fw-bold text-danger">C++ Programming Language</h1>
          <p className="lead text-muted">
            C++ is a powerful extension of C, combining the efficiency of low-level 
            programming with the flexibility of high-level features.
          </p>
        </Col>
      </Row>

      {/* About Section */}
      <Row className="align-items-center mb-5">
        <Col md={6}>
          <img
            src={cppImage1}
            alt="C++ programming"
            className="img-fluid rounded shadow"
          />
        </Col>
        <Col md={6}>
          <h3>Why Learn C++?</h3>
          <p>
            C++ is used to build game engines, real-time simulations, desktop apps, 
            operating systems, and even modern browsers. Its balance of performance 
            and flexibility makes it one of the most relevant languages in the industry.
          </p>
          <Button variant="danger" onClick={handleSubmit}>Enroll Now</Button>
        </Col>
      </Row>

      {/* Key Features */}
      <Row className="text-center mb-5">
        <h3 className="mb-4">Key Features of C++</h3>
        <Col md={4}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Img variant="top" src={cppImage2} />
            <Card.Body>
              <Card.Title>Object-Oriented</Card.Title>
              <Card.Text>
                Supports classes, inheritance, and polymorphism for structured programming.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Img variant="top" src={cppImage3} />
            <Card.Body>
              <Card.Title>High Performance</Card.Title>
              <Card.Text>
                Used in systems where speed and memory efficiency are critical, like games.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Body>
              <Card.Title>Industry Relevance</Card.Title>
              <Card.Text>
                C++ powers popular applications, from Adobe products to modern game engines like Unreal Engine.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Call to Action */}
      <Row className="text-center">
        <Col>
          <h2 className="fw-bold">Level Up Your Programming with C++</h2>
          <p className="text-muted">
            Take your coding journey further by mastering C++. Build games, 
            apps, and performance-heavy systems.
          </p>
          <Button variant="success" size="lg" onClick={handleSubmit}>
            Start Learning 🚀
          </Button>
        </Col>
      </Row>
    </Container>
    </div>
  );
}

export default CplusDetails;
