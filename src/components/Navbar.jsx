import React, { useState } from "react";
import { Navbar, Nav, Container, NavDropdown, Button, Form, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "../features/auth/authSlice";

export default function NavbarComp() {
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", password: "" });

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      alert("Please enter both username and password");
      return;
    }

    const action = await dispatch(login({ username: form.username, password: form.password }));

    if (login.fulfilled.match(action)) {
      // Successful login
      navigate("/");
      setForm({ username: "", password: "" });
    }
    // If rejected, error will show automatically via auth.error state below
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/">
          BlogApp
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              Posts
            </Nav.Link>
            {auth.user && (
              <Nav.Link as={Link} to="/new">
                Create
              </Nav.Link>
            )}
          </Nav>

          <Nav>
            {auth.user ? (
              <>
                <NavDropdown title={auth.user.username}>
                  <NavDropdown.Item as={Link} to="/profile">
                    Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item onClick={handleLogout}>Sign out</NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <Form className="d-flex align-items-center" onSubmit={handleLogin}>
                <Form.Control
                  size="sm"
                  placeholder="Username"
                  value={form.username}
                  onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
                  className="me-2"
                  style={{ width: "120px" }}
                />
                <Form.Control
                  size="sm"
                  type="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                  className="me-2"
                  style={{ width: "120px" }}
                />
                <Button size="sm" type="submit" variant="success">
                  Sign in
                </Button>
              </Form>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>

      {/* Optional error display */}
      {auth.error && (
        <Container className="mt-2">
          <Alert variant="danger" className="p-2 mb-0 text-center">
            {auth.error}
          </Alert>
        </Container>
      )}
    </Navbar>
  );
}
