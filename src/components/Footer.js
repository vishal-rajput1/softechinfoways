import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer bg-dark text-light pt-5 pb-3 mt-5">
      <Container>
        <Row className="text-start">
          {/* Company Info */}
          <Col md={5} className="mb-4">
            <h4 className="footer-brand fw-bold text-info">💻 Softech Infoways</h4>
            <p style={{ lineHeight: "1.8" }}>
              Empowering the next generation of developers with quality training in 
              modern programming languages. Learn from experts, build projects, 
              and launch your career in tech.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={3} className="mb-4">
            <h5 className="fw-semibold mb-3 text-info">Quick Links</h5>
            <ul className="list-unstyled footer-links">
              <li><a href="/" className="text-light text-decoration-none">🏠 Home</a></li>
              <li><a href="/about" className="text-light text-decoration-none">ℹ️ About Us</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">📩 Contact</a></li>
              <li><a href="/login" className="text-light text-decoration-none">🔐 Login</a></li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col md={4} className="mb-4">
            <h5 className="fw-semibold mb-3 text-info">Contact Us</h5>
            <p className="mb-1">📧 <a href="mailto:support@softechinfoways.com" className="text-light text-decoration-none">support@softechinfoways.com</a></p>
            <p className="mb-3">📞 +91 99917-38162</p>

            <div className="d-flex gap-3 fs-4">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon"><FaFacebookF /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon"><FaTwitter /></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon"><FaInstagram /></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon"><FaLinkedinIn /></a>
            </div>
          </Col>
        </Row>

        <hr className="bg-secondary" />
        <p className="text-center text-secondary small mb-0">
          © {new Date().getFullYear()} <span className="text-info">Softech Infoways</span> | All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
