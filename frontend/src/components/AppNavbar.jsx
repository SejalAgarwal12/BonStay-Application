import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AppNavbar() {
  const { authUser,logout } = useAuth();
  return (
    <Navbar
      expand="lg"
      style={{
        backgroundColor: "#9f5412ff",
        fontFamily: "cursive",
        fontSize: "20px",
        textShadow: "1px 1px 2px black",
        //  position: "fixed",
        // left: 0,
        // top: 0,
        // width: "100%",
        // zIndex: "1000" // ensure it's above carousel
      }}
      variant="dark"
    >
      <Container>
        {/* Brand */}
        <Navbar.Brand as={Link} to="/home" style={{ color: "white" }}>
          BonStay
        </Navbar.Brand>
        {/* Toggle button for small screens */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Nav Links */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {authUser ? (
              <>
                <Nav.Link as={Link} to="/home" style={{ color: "white" }}>
                  Home
                </Nav.Link>
                <Nav.Link as={Link} to="/hotels" style={{ color: "white" }}>
                  Hotels
                </Nav.Link>
                <Nav.Link as={Link} to="/bookings" style={{ color: "white" }}>
                  Bookings
                </Nav.Link>
                <Nav.Link as={Link} to="" style={{ color: "white" }} onClick={logout}>
                  Logout
                </Nav.Link>
              </>
            ) : (
              <>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
