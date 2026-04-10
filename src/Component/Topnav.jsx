import React from 'react'
import logo from "../assets/logo.png"
import { useState } from "react";
import { Container} from "react-bootstrap";
import { FaArrowRightLong, FaBarsStaggered} from 'react-icons/fa6';


function Topnav() {
  const [show, setShow] = useState(false);

  function openmenu(){
    setShow(!show)
  }

  return (
    <section id="navhed">
      <Container>
          <div className="navall">
              <div className="">
                <img src={logo} alt="logo" />
              </div>
              <div className={`menu ${show ? "active" : ""}`}>
                <ul>
                  <li><a href="">Home</a></li>
                  <li><a href="">About</a></li>
                  <li><a href="">Web</a></li>
                  <li><a href="">Graphics</a></li>
                  <li><a href="">Contact</a></li>
                </ul>
              </div>
              <div className="navbtn">
                <div className="bar" onClick={openmenu}>
                  <i><FaBarsStaggered /></i>
                </div>
                <button>Get Enroll <i>< FaArrowRightLong /></i></button>
              </div>
          </div>
      </Container>
    </section>
  );
}

export default Topnav;