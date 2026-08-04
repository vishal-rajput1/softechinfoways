import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Dashmenu() {
  const navigate = useNavigate();

  return (
    <Card className="shadow-sm p-3 h-100">
      <h5 className="mb-3">⚡ Quick Access</h5>

      <Button
        className="w-100 mt-2"
        variant="outline-primary"
        onClick={() => navigate("/Student")}
      >
        Students
      </Button>

      <Button
        className="w-100 mt-2"
        variant="outline-success"
        onClick={() => navigate("/courses")}
      >
        Courses
      </Button>

      <Button
        className="w-100 mt-2"
        variant="outline-warning"
        onClick={() => navigate("/teacher")}
      >
        Teachers
      </Button>

      <Button
        className="w-100 mt-2"
        variant="outline-dark"
        onClick={() => navigate("/reports")}
      >
        Reports
      </Button>
    </Card>
  );
}

export default Dashmenu;