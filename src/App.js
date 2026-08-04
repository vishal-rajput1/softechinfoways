import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Login from './components/Login';
import Dashboard from './components/Student';
import CDetails from './components/CDetails';
import PythonDetails from './components/PythonDetails';
import CplusDetails from './components/CplusDetails';
import ReactDetails from './components/ReactDetails';
import Courses from "./components/Courses";
import Teacher from './components/Teacher'
import Student from './components/Student'
// import Reports from "./components/Reports";


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* main pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/student" element={<Student />} />
          <Route path="/teacher" element={<Teacher />} />
           <Route path="/courses" element={<Courses />} />
        {/* <Route path="/reports" element={<Reports />} /> */}

          {/* language details */}
          <Route path="/course/cdetails" element={<CDetails />} />
           <Route path="/course/pythondetails" element={<PythonDetails />} />
          <Route path="/course/cplusdetails" element={<CplusDetails />} />
    
          <Route path="/course/reactdetails" element={<ReactDetails />} />

        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
