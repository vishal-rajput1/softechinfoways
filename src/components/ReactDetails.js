import { Container, Row, Col, Card, Button } from "react-bootstrap";
import react1 from "../react2.jpg";
import react2 from "../react.jpg"
import react3 from "../react3.jpg";
import Header from "../Header";
import { useNavigate } from "react-router-dom";

function ReactDetails() {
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
          <h1 className="fw-bold text-primary">⚛️ React.js</h1>
          <p className="lead text-muted">
            React is a powerful JavaScript library for building modern,
            interactive, and fast user interfaces with reusable components.
          </p>
        </Col>
      </Row>

      {/* About Section */}
      <Row className="align-items-center mb-5">
        <Col md={6}>
          <img
            src={react1}
            alt="React development"
            className="img-fluid rounded shadow-lg"
          />
        </Col>
        <Col md={6}>
          <h3>Why Learn React?</h3>
          <p>
            React powers some of the world’s biggest applications like Facebook,
            Instagram, Netflix, and more. With React, you can create scalable,
            reusable components that make development faster and more efficient.
          </p>
          <Button variant="primary" onClick={handleSubmit}>Start Building</Button>
        </Col>
      </Row>

      {/* Features Section */}
      <Row className="text-center mb-5">
        <h3 className="mb-4">🚀 Key Features of React</h3>
        <Col md={4}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Img variant="top" src={react2} />
            <Card.Body>
              <Card.Title>Reusable Components</Card.Title>
              <Card.Text>
                Build modular UIs with components that save time and effort.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Img variant="top" src={react3} />
            <Card.Body>
              <Card.Title>Virtual DOM</Card.Title>
              <Card.Text>
                Fast updates and rendering for smooth, high-performance apps.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Body>
              <Card.Title>Rich Ecosystem</Card.Title>
              <Card.Text>
                Works with Redux, Next.js, and thousands of community libraries.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Call to Action */}
      <Row className="text-center">
        <Col>
          <h2 className="fw-bold">Build the Future with React</h2>
          <p className="text-muted">
            From single-page apps to enterprise projects, React is your key to
            modern web development.
          </p>
          <Button variant="success" size="lg" onClick={handleSubmit}>
            Learn React Today ⚛️
          </Button>
        </Col>
      </Row>
    </Container>
    </div>
  );
}

export default ReactDetails;
