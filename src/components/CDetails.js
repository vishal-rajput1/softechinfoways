import { Container, Row, Col, Card, Button } from "react-bootstrap";
import cImage1 from "../clang.jpg";
import cImage2 from "../c.png";
import cImage3 from "../clang2.webp";
import { useNavigate } from "react-router-dom";
import Header from "../Header";

function CDetails() {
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
          <h1 className="fw-bold text-primary">C Programming Language</h1>
          <p className="lead text-muted">
            C is one of the most powerful and widely used programming languages.
            It is the foundation of many modern languages like C++, Java, and Python.
          </p>
        </Col>
      </Row>

      {/* About Section */}
      <Row className="align-items-center mb-5">
        <Col md={6}>
          <img
            src={cImage1}
            alt="C programming"
            className="img-fluid rounded shadow"
          />
        </Col>
        <Col md={6}>
          <h3>Why Learn C?</h3>
          <p>
            C is fast, efficient, and close to hardware, making it perfect for
            building operating systems, compilers, databases, and more.
            Understanding C will give you a strong foundation to learn other
            programming languages.
          </p>
          <Button variant="primary" onClick={handleSubmit}>Enroll Now</Button>
        </Col>
      </Row>

      {/* Key Features */}
      <Row className="text-center mb-5">
        <h3 className="mb-4">Key Features of C</h3>
        <Col md={4}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Img variant="top" src={cImage2} />
            <Card.Body>
              <Card.Title>System Programming</Card.Title>
              <Card.Text>
                C is widely used for building operating systems like Windows, Linux, and UNIX.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Img variant="top" src={cImage3} />
            <Card.Body>
              <Card.Title>Performance</Card.Title>
              <Card.Text>
                C provides high performance and low-level memory access, making it extremely efficient.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Body>
              <Card.Title>Foundation for Other Languages</Card.Title>
              <Card.Text>
                Mastering C helps you learn advanced languages like C++, Java, and Python easily.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Call to Action */}
      <Row className="text-center">
        <Col>
          <h2 className="fw-bold">Ready to Start Learning?</h2>
          <p className="text-muted">
            Enroll in our C Language course today and take the first step
            towards becoming a programmer.
          </p>
          <Button variant="success" size="lg" onClick={handleSubmit}>
            Join Now 🚀
          </Button>
        </Col>
      </Row>
    </Container>
    </div>
  );
}

export default CDetails;
