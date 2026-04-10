import React from 'react'
import { Container } from 'react-bootstrap'
import citlogo1 from "../assets/citlogo1.png"
import footerimg from "../assets/footerimg.png"
import { FaPhoneAlt } from 'react-icons/fa'
import { CiMail } from 'react-icons/ci'
import { FaLocationDot } from 'react-icons/fa6'

const Footer = () => {
  return (
    <>
    <section id='footer'>
        <Container>
            <div className="row row-cols-1 row-cols-sm-1 row-cols-md-2 row-cols-lg-2 row-cols-xl-3">
                    <div className="col">
                        <div className="fotimg1">
                            <img src={citlogo1} alt="cit" />
                        </div>
                    </div>
                    <div className="col">
                        <div className="foth32div">
                            <h3>For any queries, feel free to contact us</h3>
                            <div className="fhed2div">
                                <div className="fheddiv1">
                                    <h4><i><FaPhoneAlt  /></i> 017XX XXX XXX</h4>
                                    <h4><i><FaPhoneAlt  /></i> 017XX XXX XXX</h4>
                                </div>
                                 <div className="fheddiv2">
                                    <h4> <i><CiMail /></i> supposemail.com</h4>
                                    <h4> <i><CiMail /></i> supposemail.com</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="fhedri">
                            <h3>Download App</h3>
                            <div className="">
                                <img src={footerimg} alt="daown" />
                            </div>
                        </div>
                    </div>
            </div>
            <div className="hrtag">
                <hr/>
            </div>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-2 row-cols-xl-3">
                    <div className="col">
                        <div className="fotseched">
                            <h3><i><FaLocationDot /></i> Head Office - Main Campus</h3>
                            <h4>Momtaz Plaza, Dhanmondi, Dhaka</h4>
                            <h4>+880 1777308777, +880 1624666000</h4>
                        </div>
                    </div>
                    <div className="col">
                         <div className="fotseched">
                           <h3><i><FaLocationDot /></i> Head Office - Main Campus</h3>
                            <h4>Momtaz Plaza, Dhanmondi, Dhaka</h4>
                            <h4>+880 1777308777, +880 1624666000</h4>
                        </div>
                    </div>
                    <div className="col">
                         <div className="fotseched">
                            <h3><i><FaLocationDot /></i> Head Office - Main Campus</h3>
                            <h4>Momtaz Plaza, Dhanmondi, Dhaka</h4>
                            <h4>+880 1777308777, +880 1624666000</h4>
                        </div>
                    </div>
            </div>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-2 row-cols-xl-4">
                    <div className="col">
                         <div className="fotseched">
                            <h3><i><FaLocationDot /></i> Head Office - Main Campus</h3>
                            <h4>Momtaz Plaza, Dhanmondi, Dhaka</h4>
                            <h4>+880 1777308777, +880 1624666000</h4>
                        </div>
                    </div>
                    <div className="col">
                         <div className="fotseched">
                            <h3><i><FaLocationDot /></i> Head Office - Main Campus</h3>
                            <h4>Momtaz Plaza, Dhanmondi, Dhaka</h4>
                            <h4>+880 1777308777, +880 1624666000</h4>
                        </div>
                    </div>
                    <div className="col">
                         <div className="fotseched">
                            <h3><i><FaLocationDot /></i> Head Office - Main Campus</h3>
                            <h4>Momtaz Plaza, Dhanmondi, Dhaka</h4>
                            <h4>+880 1777308777, +880 1624666000</h4>
                        </div>
                    </div>
                    <div className="col">
                         <div className="fotseched">
                            <h3><i><FaLocationDot /></i> Head Office - Main Campus</h3>
                            <h4>Momtaz Plaza, Dhanmondi, Dhaka</h4>
                            <h4>+880 1777308777, +880 1624666000</h4>
                        </div>
                    </div>
            </div>
        </Container>
    </section>
    </>
  )
}

export default Footer