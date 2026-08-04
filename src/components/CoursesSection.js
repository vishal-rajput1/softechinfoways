import { Card, Button } from "react-bootstrap";
import "../App.css"; 
import { Link } from "react-router-dom";

function CoursesSection(props) {
  return (
    <Card className="course-card text-start">
      <Card.Img
        variant="top"
        src={props.pic}
        className="course-img"
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="text-left">{props.name}</Card.Title>
        <Card.Text className="flex-grow-1 text-muted">{props.para}</Card.Text>
        <Button as={Link} to={props.link} variant="primary" className="mt-auto mx-auto">
          Details
        </Button>
      </Card.Body>
    </Card>
  );
}

export default CoursesSection;
