import { NavLink } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

export default function Nav_Bar() {
  return (
    <>
      <Navbar.Collapse expand="lg" className="d-flex justify-content-between">
        <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Nav>
          <NavLink className="Navlink" to="/">
            Home
          </NavLink>
          <NavLink className="Navlink" to="/products">
            Products
          </NavLink>
          <NavLink className="Navlink" to="/login">
            Log In
          </NavLink>
        </Nav>
      </Navbar.Collapse>
    </>
  );
}
