import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import './Login.css';
import Header from '../Header';
import { useNavigate } from "react-router";
import { useState } from 'react';
function Login() {
  let navigate = useNavigate();
  const [username,setUsername]=useState("")
  const [Password,setPassword]=useState("")
  function handleSubmit()
  {
    if(username==="vishal123@gmail.com" && Password==="vishal123")
      {
            navigate('/dashboard')
      }
      else{
        alert("user name and password is not correct")
      }
 
    
  }
  return (
    <div>
    <Header />&nbsp;
 
    <Form className="login-form">
      
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control onChange={(e)=>setUsername(e.target.value)} type="email" placeholder="Enter email" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control onChange={(e)=>setPassword(e.target.value)} type="password" placeholder="Password" />
      </Form.Group>
      <Button variant="primary"  onClick={()=>handleSubmit()} className="login-btn">
        Login
      </Button>
    </Form>
  </div>
  );
}

export default Login;
