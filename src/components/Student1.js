import { useState } from "react";
import { Container, Row, Col, Table, Button, Modal, Form,Card} from "react-bootstrap";
import Navbar from "react-bootstrap/Navbar";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "../App.css";

function Dashboard() {
  let navigate = useNavigate();
  function handleSubmit()
  {
   navigate('/Login')
  }
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isEditing, setIsEditing] = useState(false);


  // Initial student records
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul Sharma", course: "Python", email: "rahul@example.com", status: "Active" },
    { id: 2, name: "Priya Verma", course: "C++", email: "priya@example.com", status: "Completed" },
    { id: 3, name: "Arjun Mehta", course: "JavaScript", email: "arjun@example.com", status: "Active" },
    { id: 4, name: "Vishal Kumar", course: "React", email: "vishal@example.com", status: "Active" },
    { id: 5, name: "Akash Khinda", course: "Java", email: "akash@example.com", status: "Active" },
    { id: 6, name: "Madhav Mehta", course: "SQL", email: "madhav@example.com", status: "Active" },
    { id: 7, name: "Robin Singh", course: "PHP", email: "robin@example.com", status: "Active" },
    { id: 8, name: "Sunil Gadai", course: "Html", email: "sunil@example.com", status: "Active" },
    { id: 9, name: "Pawan Thaiya", course: "C Language", email: "pawan@example.com", status: "Active" },
    { id: 10, name: "sanjay Gadai", course: "Tally", email: "sanjay@example.com", status: "Active" },
    { id: 11, name: "Raj Rani", course: "Basic", email: "rajrani@example.com", status: "completed" },
    { id: 12, name: "Shweta Bhardwaj", course: "Data Analytic", email: "swtabhardwaj@example.com", status: "Active" },
    
  ]);

  const [newStudent, setNewStudent] = useState({
    name: "",
    course: "",
    email: "",
    status: "Active",
  });
  
  // Handle new student input
  const handleChange = (e) => {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  };
  
  // Add new student
  const handleAddRecord = () => {
    setStudents([...students, { id: students.length + 1, ...newStudent }]);
    setShowModal(false);
    setNewStudent({ name: "", course: "", email: "", status: "Active" });
  };
  
  // Delete student
  const handleDelete = (id) => {
    setStudents(students.filter((stu) => stu.id !== id));
  };
  
  // View student details
  const handleView = (student) => {
    setSelectedStudent(student);
    setShowViewModal(true);
  };

  // Handle edit toggle
  const handleEdit = () => {
    setIsEditing(true);
  };

  // Handle edit form change
  const handleEditChange = (e) => {
    setSelectedStudent({ ...selectedStudent, [e.target.name]: e.target.value });
  };

  // Save edited record
  const handleSaveEdit = () => {
    setStudents(
      students.map((stu) =>
        stu.id === selectedStudent.id ? selectedStudent : stu
      )
    );
    setIsEditing(false);
    setShowViewModal(false);
  };

  return (
      <div style={{ backgroundColor: "#f8f9fb", minHeight: "100vh" }}>
    {/* ===== Top Header ===== */}
      <div className="bg-primary py-3 shadow-sm text-white">
      <Navbar expand="lg" variant="dark">
        <Container fluid>
          <Row className="align-items-center w-100">
            {/* Left side - Logo */}
            <Col md={2} className="d-flex align-items-center">
             
      
        <Navbar.Brand as={Link} to="/">
        <img
        src={require("../computer11.jpg.png")}
        alt="Logo"
        width="45"
        height="45"
        className="me-2 rounded-circle shadow-sm"
      />
     
        </Navbar.Brand>
            </Col>

            {/* Middle empty space */}
            <Col md={6}></Col>

            {/* Right side - Welcome + Logout */}
            <Col md={4} className="text-end">
              <Navbar.Collapse id="basic-navbar-nav">
                
              </Navbar.Collapse>
              <span className="me-3">Welcome, Admin</span>
              <Button variant="danger" size="sm" onClick={handleSubmit}>Logout</Button>
            </Col>
          </Row>
        </Container>
      </Navbar>
    </div>

    <Container className="my-5">
      <Row>
        {/* Left Column - Buttons */}
  <Col md={3}>
  <Card className="quick-access-card border-0 shadow-sm rounded-4 p-3">
    <Card.Body>
      <div className="d-flex align-items-center mb-4">
        <div className="icon-circle bg-primary text-white me-2">
          ⚡
        </div>
        <h5 className="m-0 fw-bold text-dark">Quick Access</h5>
      </div>

      <div className="quick-links">
        {[
          { label: "📊 Dashboard Overview", color: "primary" },
          { label: "📘 Manage Courses", color: "info" },
          { label: "👨‍🎓 Student Records", color: "success" },
          { label: "📈 Reports & Analytics", color: "warning" },
          // { label: "⚙️ Settings", color: "secondary" },
        ].map((item, i) => (
          <div
            key={i}
            className={`quick-item bg-${item.color}-subtle border-start border-${item.color} ps-3 py-3 mb-3 rounded-3 shadow-sm hover-card`}
          >
            <span className="fw-semibold text-dark">{item.label}</span>
          </div>
        ))}
      </div>
    </Card.Body>
  </Card>
</Col>


        {/* Right Column - Student Records */}
        <Col md={9}>
         <Card className="shadow-lg border-0">
              <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="m-0">Student Records</h3>
            <Button variant="success" size="md" onClick={() => setShowModal(true)}>
              ➕ Add Record
            </Button>
          </div>

          <Table striped bordered hover responsive className="shadow-sm text-start">
            <thead className="table-dark text-left">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Course</th>
                <th>Email</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((stu, index) => (
                <tr key={stu.id} className="text-left align-left">
                  <td>{index + 1}</td>
                  <td>{stu.name}</td>
                  <td>{stu.course}</td>
                  <td>{stu.email}</td>
                  <td>
                          <span
                            className={`badge ${
                              stu.status === "Active"
                                ? "bg-success"
                                : stu.status === ""
                                ? "bg-primary"
                                : "bg-warning text-dark"
                            }`}
                          >
                    {stu.status}
                    </span>
                  </td>
                  <td>
                    <Button size="sm" variant="info" className="me-2" onClick={() =>handleView(stu)}>
                      View
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => handleDelete(stu.id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
           </Table>
          </Card.Body>
         </Card>
        </Col>
      </Row>
    </Container>

    {/* ===== Add Student Modal ===== */}
    <Modal show={showModal} onHide={() => setShowModal(false)} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Student Record</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          {[
            { label: "Full Name", name: "name", type: "text", placeholder: "Enter student name" },
            { label: "Course", name: "course", type: "text", placeholder: "Enter course name" },
            { label: "Email", name: "email", type: "email", placeholder: "Enter email" },
          ].map((field, i) => (
            <Form.Group className="mb-3" key={i}>
              <Form.Label>{field.label}</Form.Label>
              <Form.Control
                type={field.type}
                name={field.name}
                value={newStudent[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
              />
            </Form.Group>
          ))}

          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select
              name="status"
              value={newStudent.status}
              onChange={handleChange}
            >
              {["Active", "Completed", "Pending"].map((status, i) => (
                <option key={i}>{status}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => setShowModal(false)}>
          Cancel
        </Button>
        <Button variant="success" onClick={handleAddRecord}>
          Save Record
        </Button>
      </Modal.Footer>
    </Modal>
    {/* ===== View & Edit Student Modal ===== */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)} centered>
        <Modal.Header closeButton className="bg-info text-white">
          <Modal.Title>👨‍🎓 Student Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedStudent && !isEditing ? (
            <div>
              <p><b>Name:</b> {selectedStudent.name}</p>
              <p><b>Course:</b> {selectedStudent.course}</p>
              <p><b>Email:</b> {selectedStudent.email}</p>
              <p><b>Status:</b> {selectedStudent.status}</p>
            </div>
          ) : (
            selectedStudent && (
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={selectedStudent.name}
                    onChange={handleEditChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Course</Form.Label>
                  <Form.Control
                    type="text"
                    name="course"
                    value={selectedStudent.course}
                    onChange={handleEditChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={selectedStudent.email}
                    onChange={handleEditChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    name="status"
                    value={selectedStudent.status}
                    onChange={handleEditChange}
                  >
                    {["Active", "Completed", "Pending"].map((status, i) => (
                      <option key={i}>{status}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Form>
            )
          )}
        </Modal.Body>
        <Modal.Footer>
          {!isEditing ? (
            <>
              <Button variant="warning" onClick={handleEdit}>
                ✏️ Edit
              </Button>
              <Button variant="secondary" onClick={() => setShowViewModal(false)}>
                Close
              </Button>
            </>
          ) : (
            <>
              <Button variant="secondary" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button variant="success" onClick={handleSaveEdit}>
                💾 Save Changes
              </Button>
            </>
          )}
        </Modal.Footer>
      </Modal>
  </div>

  );
}

export default Dashboard;
