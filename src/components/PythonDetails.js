import { Container, Row, Col, Card, Button } from "react-bootstrap";
import python1 from "../python.png";
import python2 from "../python1.webp";
import python3 from "../python2.webp";
import { useNavigate } from "react-router-dom";
import Header from"../Header"

function PythonDetails() {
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
          <h1 className="fw-bold text-success">Python Programming Language</h1>
          <p className="lead text-muted">
            Python is a beginner-friendly yet powerful language, loved for its
            simplicity, versatility, and vast community support.
          </p>
        </Col>
      </Row>

      {/* About Section */}
      <Row className="align-items-center mb-5">
        <Col md={6}>
          <img
            src={python1}
            alt="Python programming"
            className="img-fluid rounded shadow"
          />
        </Col>
        <Col md={6}>
          <h3>Why Learn Python?</h3>
          <p>
            Python is widely used in web development, data science, AI, machine learning,
            automation, and more. Its simple syntax makes it perfect for beginners, while 
            its libraries make it powerful for professionals.
          </p>
          <Button variant="success" onClick={handleSubmit}>Enroll Now</Button>
        </Col>
      </Row>

      {/* Key Features */}
      <Row className="text-center mb-5">
        <h3 className="mb-4">Key Features of Python</h3>
        <Col md={4}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Img variant="top" src={python2} />
            <Card.Body>
              <Card.Title>Beginner Friendly</Card.Title>
              <Card.Text>
                Easy-to-read syntax, making programming accessible for everyone.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Img variant="top" src={python3} />
            <Card.Body>
              <Card.Title>Versatile</Card.Title>
              <Card.Text>
                From web apps to AI models, Python works in almost every domain.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Body>
              <Card.Title>Huge Community</Card.Title>
              <Card.Text>
                Python has a massive global community and thousands of libraries.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Call to Action */}
      <Row className="text-center">
        <Col>
          <h2 className="fw-bold">Boost Your Career with Python</h2>
          <p className="">
            Whether you dream of being a data scientist, AI engineer, or web developer, 
            Python will take you there.
          </p>
          <Button variant="primary" size="lg" onClick={handleSubmit}>
            Start Learning Python 🐍
          </Button>
        </Col>
      </Row>
    </Container>
    </div>
  );
}

export default PythonDetails;
