import { Container } from "react-bootstrap";
import CoursesSection from "./components/CoursesSection";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import c from './clang2.webp'
import CPLUS from './cplus1.webp'
import python from './python1.webp'
import React from './react.jpg'
// import logo192 from './logo192.png'

function Course(){
    return(
    <div className="course-card text-start">

        <Container className="py-5"> 
            <Row>
                
                <Col><CoursesSection name="C Language" para="C is a general-purpose programming language that has been widely used for over 50 years.C is very powerful and Basic language; it has been used to develop operating systems, databases, creatin sites ,applications, etc." pic={c} link="/course/cdetails"/></Col>
                
                <Col><CoursesSection name="Python" para="Python is an interpreted, object-oriented, high-level programming language with dynamic semantics developed by Guido van Rossum. It was originally released in 1991. Designed to be easy as well as fun, the name Python" pic={python} link="/course/pythondetails"/></Col>
                
                <Col><CoursesSection name="C++" para="C++ general-purpose programming language developed by Bjarne Stroustrup as an extension of the C language. It is known for its performance, efficiency, and flexibility, making it suitable for a wide range of applications. " pic={CPLUS} link="/course/cplusdetails"/></Col>
                
                <Col><CoursesSection name="React" para="React can be used to develop single-page, mobile, or server-rendered applications with frameworks like Next. js and Remix. Because React is only concerned with the user interface and rendering components to the DOM" pic={React} link="/course/reactdetails" /></Col>
                

            </Row>
        </Container>
    </div>
    )
}
export default Course;