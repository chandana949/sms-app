import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
function Navbar() {
 return (
   <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
     <div className="container">
       <Link className="navbar-brand" to="/">SMS</Link>
       <div>
         <ul className="navbar-nav ms-auto d-flex flex-row gap-3">
           <li><Link className="nav-link" to="/">Home</Link></li>
           <li><Link className="nav-link" to="/register">Register</Link></li>
           <li><Link className="nav-link" to="/login">Login</Link></li>
           <li><Link className="nav-link" to="/contact">Contact</Link></li>
           <li><Link className="nav-link" to="/about">About</Link></li>
         </ul>
       </div>
     </div>
   </nav>
 );
}
function Home() {
 return (
   <div className="container mt-5 text-center">
     <h1>Student Management System</h1>
     <p className="lead">Manage students efficiently</p>
   </div>
 );
}
function Register() {
 return (
   <div className="container mt-5">
     <div className="card p-4 mx-auto" style={{ maxWidth: "400px" }}>
       <h3 className="text-center">Register</h3>
       <form>
         <input className="form-control mb-3" placeholder="Name" />
         <input className="form-control mb-3" placeholder="Email" />
         <input className="form-control mb-3" placeholder="Password" type="password" />
         <button className="btn btn-success w-100">Register</button>
       </form>
     </div>
   </div>
 );
}
function Login() {
 return (
   <div className="container mt-5">
     <div className="card p-4 mx-auto" style={{ maxWidth: "400px" }}>
       <h3 className="text-center">Login</h3>
       <form>
         <input className="form-control mb-3" placeholder="Email" />
         <input className="form-control mb-3" placeholder="Password" type="password" />
         <button className="btn btn-primary w-100">Login</button>
       </form>
     </div>
   </div>
 );
}
function Contact() {
 return (
   <div className="container mt-5">
     <div className="card p-4">
       <h3>Contact</h3>
       <p>Email: support@sms.com</p>
       <p>Phone: +91 9876543210</p>
     </div>
   </div>
 );
}
function About() {
 return (
   <div className="container mt-5">
     <div className="card p-4">
       <h3>About</h3>
       <p>This is a Student Management System built using React.</p>
     </div>
   </div>
 );
}
export default function App() {
 return (
   <Router>
     <Navbar />
     <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/register" element={<Register />} />
       <Route path="/login" element={<Login />} />
       <Route path="/contact" element={<Contact />} />
       <Route path="/about" element={<About />} />
     </Routes>
   </Router>
 );
}
