import "../App.css";
import { useState, useEffect } from "react";
import { Container, Row, Col, Table, Button, Modal, Form, Card } from "react-bootstrap";
import Navbar from "react-bootstrap/Navbar";
import { useNavigate, Link } from "react-router-dom";
import Dashmenu from "./Dashmenu";
function Dashboard() {
  let navigate = useNavigate();

  function handleSubmit() {
    navigate("/Login");
  }

  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState({
  id: "",
  name: "",
  course: "",
  email: "",
  status: "Active"
});
  const [isEditing, setIsEditing] = useState(false);
  const [students, setStudents] = useState([]);

  // ================= FETCH STUDENTS =================
  const fetchStudents = () => {
    fetch("http://localhost:4000/getdata")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data.message);
      })
      .catch((err) => console.error("Fetch Error:", err));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ================= ADD STUDENT =================
  const [newStudent, setNewStudent] = useState({
    id: "",
    name: "",
    course: "",
    email: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setNewStudent({ ...newStudent, [e.target.id]: e.target.value });
  };

  const handleAddRecord = () => {
     const studentToSend = {
    ...newStudent,
    id: Number(newStudent.id)   // convert string → integer
  };
    
    fetch("http://localhost:4000/insertdata", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(studentToSend),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        fetchStudents();
        setShowModal(false);
        setNewStudent({id:"", name: "", course: "", email: "", status: "Active" });
      })
      .catch((err) => console.error("Insert Error:", err));
  };

  // ================= DELETE STUDENT =================
const handleDelete = async (id) => {
  if (!window.confirm("Are you sure?")) return;

  try {
    const res = await fetch(
      `http://localhost:4000/deletedata/${id}`,
      { method: "DELETE" }
    );

    const data = await res.json();
    alert(data.message);
    fetchStudents();
  } catch (err) {
    console.error("Delete Error:", err);
    alert("Delete failed");
  }
};


  // ================= VIEW STUDENT =================
  const handleView = (student) => {
    setSelectedStudent(student);
    setShowViewModal(true);
    setIsEditing(false);
  };

  // ================= EDIT STUDENT =================
  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleEditChange = (e) => {
    setSelectedStudent({ ...selectedStudent, [e.target.id]: e.target.value });
  };

  // ================= SAVE UPDATE =================
  const handleSaveEdit = () => {
  const updatedStudent = {
    ...selectedStudent,
    id: Number(selectedStudent.id) // convert id to number
  };
    
    console.log("Updating:", selectedStudent);

    fetch(`http://localhost:4000/updatedata/${updatedStudent.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
       id: updatedStudent.id,
       name: updatedStudent.name,
       course: updatedStudent.course,
       email: updatedStudent.email, 
       status: updatedStudent.status})
    })

 

      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        fetchStudents();
        setShowViewModal(false);
        setIsEditing(false);
      })
      .catch((err) => console.error("Update Error:", err));
  };

  // ================= UI =================
  return (
    <div style={{ backgroundColor: "#f8f9fb", minHeight: "100vh" }}>
      
      {/* HEADER */}
      <div className="bg-primary py-3 text-white">
        <Navbar variant="dark">
          <Container fluid>
            <Row className="w-100 align-items-center">
              <Col md={2}>
                <Navbar.Brand as={Link} to="/">
                  <img
                    src={require("../computer11.jpg.png")}
                    alt="Logo"
                    width="45"
                    height="45"
                    className="rounded-circle"
                  />
                </Navbar.Brand>
              </Col>
              <Col md={6}></Col>
              <Col md={4} className="text-end">
                Welcome, Admin
                <Button variant="danger" size="sm" className="ms-3" onClick={handleSubmit}>
                  Logout
                </Button>
              </Col>
            </Row>
          </Container>
        </Navbar>
      </div>

      <Container className="my-5">
        <Row>
              <Col md={3}>
  <Card className="shadow-sm p-3">
   
<Dashmenu/>
  </Card>
</Col>
          {/* TABLE */}
          <Col md={9}>
           
            <Card className="shadow-lg">
              <Card.Body>
                <div className="d-flex justify-content-between mb-3">
                  <h3>Student Records</h3>
                  <Button variant="success" onClick={() => setShowModal(true)}>
                    ➕ Add Record
                  </Button>
                </div>

                <Table bordered hover responsive>
                  <thead className="table-dark">
                    <tr>
                      <th>id</th>
                      <th>Name</th>
                      <th>Course</th>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {students.map((stu, index) => (
                      <tr key={stu.id}>
                        <td>{stu.id}</td>
                        <td>{stu.name}</td>
                        <td>{stu.course}</td>
                        <td>{stu.email}</td>
                        <td>{stu.status}</td>
                        <td>
                          <Button size="sm" variant="info" onClick={() => handleView(stu)}>
                            View
                          </Button>{" "}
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

      {/* ADD MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add Student</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Control className="mb-3" id="id" type="number" placeholder="id" value={newStudent.id} onChange={handleChange} />
            <Form.Control className="mb-3" id="name" placeholder="Name" value={newStudent.name} onChange={handleChange} />
            <Form.Control className="mb-3" id="course" placeholder="Course" value={newStudent.course} onChange={handleChange} />
            <Form.Control className="mb-3" id="email" placeholder="Email" value={newStudent.email} onChange={handleChange} />
            <Form.Select id="status" value={newStudent.status} onChange={handleChange}>

              <option>Active</option>
              <option>Completed</option>
              <option>Pending</option>
            </Form.Select>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="success" onClick={handleAddRecord}>Save</Button>
        </Modal.Footer>
      </Modal>

      {/* VIEW / EDIT MODAL */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Student Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedStudent && !isEditing ? (
            <>
              <p><b>id:</b> {selectedStudent.id}</p>
              <p><b>Name:</b> {selectedStudent.name}</p>
              <p><b>Course:</b> {selectedStudent.course}</p>
              <p><b>Email:</b> {selectedStudent.email}</p>
              <p><b>Status:</b> {selectedStudent.status}</p>
            </>
          ) : selectedStudent && (
            <Form>
              <Form.Control className="mb-3" id="id"type="number" value={selectedStudent.id} onChange={handleEditChange} />
              <Form.Control className="mb-3" id="name" value={selectedStudent.name} onChange={handleEditChange} />
              <Form.Control className="mb-3" id="course" value={selectedStudent.course} onChange={handleEditChange} />
              <Form.Control className="mb-3" id="email" value={selectedStudent.email} onChange={handleEditChange} />
              <Form.Select id="status" value={selectedStudent.status} onChange={handleEditChange}>
                <option>Active</option>
                <option>Completed</option>
                <option>Pending</option>
              </Form.Select>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          {!isEditing ? (
            <>
              <Button variant="warning" onClick={handleEdit}>Edit</Button>
              <Button variant="secondary" onClick={() => setShowViewModal(false)}>Close</Button>
            </>
          ) : (
            <>
              <Button variant="secondary" onClick={() => setIsEditing(false)}>Cancel</Button>
              <Button variant="success" onClick={handleSaveEdit}>Save</Button>
            </>
          )}
        </Modal.Footer>
      </Modal>

    </div>
  );
}

export default Dashboard;
