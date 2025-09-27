import React from 'react';
import { Container } from "react-bootstrap";

function Footer() {
  return (
    <footer className="text-white text-center py-3 mt-5"
      style={{
        position: "fixed",
        left: 0,
        bottom: 0,
        width: "100%",
        padding: "15px",
        background: "#9f5412ff",
        fontFamily:"cursive",
        zIndex: "1000" // ensure it's above carousel
      }}>
         <Container>
        <p className="mb-0">
          © {new Date().getFullYear()} WeCare. All Rights Reserved.
        </p>
      </Container>
      </footer>
  )
}

export default Footer