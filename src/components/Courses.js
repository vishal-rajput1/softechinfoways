import "../App.css";
import { useState, useEffect } from "react";
import { Container, Row, Col, Table, Button, Modal, Form, Card } from "react-bootstrap";
import Navbar from "react-bootstrap/Navbar";
import { useNavigate, Link } from "react-router-dom";
import Dashmenu from "./Dashmenu";

function Courses() {
  let navigate = useNavigate();

  function handleSubmit() {
    navigate("/Login");
  }

  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedcourses, setselectedcourses] = useState({
  id: "",
  course: "",
  code: "",
  fee: "Active"
});
  const [isEditing, setIsEditing] = useState(false);
  const [courses, setcourses] = useState([]);

  // ================= FETCH CourseS =================
  const fetchcourses = () => {
    fetch("http://localhost:4000/getcoursedata")
      .then((res) => res.json())
      .then((data) => {
        setcourses(data.message);
      })
      .catch((err) => console.error("Fetch Error:", err));
  };

  useEffect(() => {
    fetchcourses();
  }, []);

  // ================= ADD Course =================
  const [newcourse, setNewcourse] = useState({
    id: "",
    course: "",
    code: "",
    fee: "Active",
  });

  const handleChange = (e) => {
    setNewcourse({ ...newcourse, [e.target.id]: e.target.value });
  };

  const handleAddRecord = () => {
     const coursetosend = {
    ...newcourse,
    id: Number(newcourse.id)   // convert string → integer
  };
    
    fetch("http://localhost:4000/insertcoursedata", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(coursetosend),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        fetchcourses();
        setShowModal(false);
        setNewcourse({id:"", course: "", code: "", fee: "Active" });
      })
      .catch((err) => console.error("Insert Error:", err));
  };

  // ================= DELETE Course =================
const handleDelete = async (id) => {
  if (!window.confirm("Are you sure?")) return;

  try {
    const res = await fetch(
      `http://localhost:4000/deletecoursedata/${id}`,
      { method: "DELETE" }
    );

    const data = await res.json();
    alert(data.message);
    fetchcourses();
  } catch (err) {
    console.error("Delete Error:", err);
    alert("Delete failed");
  }
};


  // ================= VIEW Course =================
  const handleView = (course) => {
    setselectedcourses(course);
    setShowViewModal(true);
    setIsEditing(false);
  };

  // ================= EDIT Course =================
  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleEditChange = (e) => {
    setselectedcourses({ ...selectedcourses, [e.target.id]: e.target.value });
  };

  // ================= SAVE UPDATE =================
  const handleSaveEdit = () => {
  const updatecourse = {
    ...selectedcourses,
    id: Number(selectedcourses.id) // convert id to number
  };
    
    console.log("Updating:", selectedcourses);

    fetch(`http://localhost:4000/updatecoursedata/${updatecourse.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
       id: updatecourse.id,
       course: updatecourse.course,
       code: updatecourse.code,
       fee: updatecourse.fee})
    })

 

      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        fetchcourses();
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
                  <h3>Courses Record</h3>
                  <Button variant="success" onClick={() => setShowModal(true)}>
                    ➕ Add Record
                  </Button>
                </div>

                <Table bordered hover responsive>
                  <thead className="table-dark">
                    <tr>
                      <th>id</th>
                      <th>Course Name</th>
                      <th>Code</th>
                      <th>Fee</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {courses.map((stu, index) => (
                      <tr key={stu.id}>
                        <td>{stu.id}</td>
                        <td>{stu.course}</td>
                        <td>{stu.code}</td>
                        <td>{stu.fee}</td>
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
          <Modal.Title>Add Courses</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Control className="mb-3" id="id" type="number" placeholder="id" value={newcourse.id} onChange={handleChange} />
            <Form.Control className="mb-3" id="course" placeholder="Course" value={newcourse.course} onChange={handleChange} />
            <Form.Control className="mb-3" id="code" placeholder="Email" value={newcourse.code} onChange={handleChange} />
            <Form.Select id="fee" value={newcourse.fee} onChange={handleChange}>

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
          <Modal.Title>Courses Detail</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedcourses && !isEditing ? (
            <>
              <p><b>id:</b> {selectedcourses.id}</p>
              <p><b>Course Name:</b> {selectedcourses.course}</p>
              <p><b>Email:</b> {selectedcourses.code}</p>
              <p><b>Status:</b> {selectedcourses.fee}</p>
            </>
          ) : selectedcourses && (
            <Form>
              <Form.Control className="mb-3" id="id"type="number" value={selectedcourses.id} onChange={handleEditChange} />
              <Form.Control className="mb-3" id="course" value={selectedcourses.course} onChange={handleEditChange} />
              <Form.Control className="mb-3" id="code" value={selectedcourses.code} onChange={handleEditChange} />
              <Form.Control className="mb-3" id="fee" value={selectedcourses.fee} onChange={handleEditChange}/>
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

export default Courses;
