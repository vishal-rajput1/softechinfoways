import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import "./Contact.css";
import Header from "../Header";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Replace with your WhatsApp number (no + or spaces)
  const whatsappNumber = "919991738162";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hello Softech Infoways,%0A%0A📌 Name: ${formData.name}%0A📧 Email: ${formData.email}%0A📝 Subject: ${formData.subject}%0A💬 Message: ${formData.message}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <div>
      <Header />
      <div className="contact-page">
        <Container className="py-5">
          <Row className="align-items-center">
            {/* Left Side – Info Section */}
            <Col md={5} className="mb-4">
              <h2 className="fw-bold text-warning mb-3">📩 Contact Us</h2>
              <p className="text-light fs-5">
                Have questions or want to learn more about our programming
                courses? Reach out to <b>Softech Infoways</b> — we’d love to hear from you!
              </p>

              <div className="contact-info mt-4">
                <p><FaMapMarkerAlt className="text-warning me-2" /> Near Bus Stand, Hisar, Haryana, India</p>
                <p><FaPhoneAlt className="text-warning me-2" /> +91 99917-38162</p>
                <p><FaEnvelope className="text-warning me-2" /> info@softechinfoways.com</p>
                <p><FaWhatsapp className="text-success me-2" /> Message us directly on WhatsApp!</p>
              </div>

              <div className="mt-4">
                <Button
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  variant="success"
                  className="whatsapp-btn"
                >
                  <FaWhatsapp className="me-2" /> Chat on WhatsApp
                </Button>
              </div>
            </Col>

            {/* Right Side – Form Section */}
            <Col md={7}>
              <Card className="contact-card shadow-lg border-0 rounded-4 p-4">
                <Card.Body>
                  <h3 className="text-primary fw-bold mb-4">Send Us a Message</h3>
                  <Form onSubmit={handleSubmit}>
                    <Row className="mb-3">
                      <Col md={6}>
                        <Form.Group controlId="formName">
                          <Form.Label>Full Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group controlId="formEmail">
                          <Form.Label>Email Address</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-3" controlId="formSubject">
                      <Form.Label>Subject</Form.Label>
                      <Form.Control
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Enter subject"
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formMessage">
                      <Form.Label>Message</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write your message here..."
                        required
                      />
                    </Form.Group>

                    <div className="d-grid mt-4">
                      <Button variant="primary" type="submit" className="contact-btn">
                        ✉️ Send Message
                      </Button>
                    </div>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}

export default Contact;
