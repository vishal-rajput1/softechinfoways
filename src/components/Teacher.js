import "../App.css";
import { useState, useEffect } from "react";
import { Container, Row, Col, Table, Button, Modal, Form, Card } from "react-bootstrap";
import Navbar from "react-bootstrap/Navbar";
import { useNavigate, Link } from "react-router-dom";
import Dashmenu from "./Dashmenu";

function Teacher() {
  let navigate = useNavigate();

  function handleSubmit() {
    navigate("/Login");
  }

  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectteacher, setselectedteacher] = useState({
  id: "",
  name: "",
  subject: "",
  email: "",
  status: "Active"
});
  const [isEditing, setIsEditing] = useState(false);
  const [teachers, setteachers] = useState([]);

  // ================= FETCH TeacherS =================
  const fetchteacher = () => {
    fetch("http://localhost:4000/getteacher")
      .then((res) => res.json())
      .then((data) => {
        setteachers(data.message);
      })
      .catch((err) => console.error("Fetch Error:", err));
  };

  useEffect(() => {
    fetchteacher();
  }, []);

  // ================= ADD Teacher =================
  const [newteacher, setNewteacher] = useState({
    id: "",
    name: "",
    subject: "",
    email: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setNewteacher({ ...newteacher, [e.target.id]: e.target.value });
  };

  const handleAddRecord = () => {
     const teachertosend = {
    ...newteacher,
    id: Number(newteacher.id)   // convert string → integer
  };
    
    fetch("http://localhost:4000/insertteacher", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(teachertosend),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        fetchteacher();
        setShowModal(false);
        setNewteacher({id:"", name: "", subject: "", email: "", status: "Active" });
      })
      .catch((err) => console.error("Insert Error:", err));
  };

  // ================= DELETE Teacher =================
const handleDelete = async (id) => {
  if (!window.confirm("Are you sure?")) return;

  try {
    const res = await fetch(
      `http://localhost:4000/deleteteacher/${id}`,
      { method: "DELETE" }
    );

    const data = await res.json();
    alert(data.message);
    fetchteacher();
  } catch (err) {
    console.error("Delete Error:", err);
    alert("Delete failed");
  }
};


  // ================= VIEW Teacher =================
  const handleView = (teacher) => {
    setselectedteacher(teacher);
    setShowViewModal(true);
    setIsEditing(false);
  };

  // ================= EDIT Teacher =================
  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleEditChange = (e) => {
    setselectedteacher({ ...selectteacher, [e.target.id]: e.target.value });
  };

  // ================= SAVE UPDATE =================
  const handleSaveEdit = () => {
  const updatedteacher = {
    ...selectteacher,
    id: Number(selectteacher.id) // convert id to number
  };
    
    console.log("Updating:", selectteacher);

    fetch(`http://localhost:4000/updateteacher/${updatedteacher.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
       id: updatedteacher.id,
       name: updatedteacher.name,
       subject: updatedteacher.subject,
       email: updatedteacher.email,
       status: updatedteacher.status})
    })

 

      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        fetchteacher();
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
        <Col md={9}>
            <Card className="shadow-lg">
              <Card.Body>
                <div className="d-flex justify-content-between mb-3">
                  <h3>Teacher Records</h3>
                  <Button variant="success" onClick={() => setShowModal(true)}>
                    ➕ Add Record
                  </Button>
                </div>

                <Table bordered hover responsive>
                  <thead className="table-dark">
                    <tr>
                      <th>id</th>
                      <th>Name</th>
                      <th>Subject</th>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {teachers.map((stu, index) => (
                      <tr key={stu.id}>
                        <td>{stu.id}</td>
                        <td>{stu.name}</td>
                        <td>{stu.subject}</td>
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
          <Modal.Title>Add Teacher</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Control className="mb-3" id="id" type="number" placeholder="id" value={newteacher.id} onChange={handleChange} />
            <Form.Control className="mb-3" id="name" placeholder="Name" value={newteacher.name} onChange={handleChange} />
            <Form.Control className="mb-3" id="subject" placeholder="subject" value={newteacher.subject} onChange={handleChange} />
            <Form.Control className="mb-3" id="email" placeholder="Email" value={newteacher.email} onChange={handleChange} />
            <Form.Select id="status" value={newteacher.status} onChange={handleChange}>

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
          <Modal.Title>Teacher Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectteacher && !isEditing ? (
            <>
              <p><b>id:</b> {selectteacher.id}</p>
              <p><b>Name:</b> {selectteacher.name}</p>
              <p><b>subject:</b> {selectteacher.subject}</p>
              <p><b>Email:</b> {selectteacher.email}</p>
              <p><b>Subject:</b> {selectteacher.status}</p>
            </>
          ) : selectteacher && (
            <Form>
              <Form.Control className="mb-3" id="id"type="number" value={selectteacher.id} onChange={handleEditChange} />
              <Form.Control className="mb-3" id="name" value={selectteacher.name} onChange={handleEditChange} />
              <Form.Control className="mb-3" id="subject" value={selectteacher.subject} onChange={handleEditChange} />
              <Form.Control className="mb-3" id="email" value={selectteacher.email} onChange={handleEditChange} />
              <Form.Select id="status" value={selectteacher.status} onChange={handleEditChange}>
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

export default Teacher;
