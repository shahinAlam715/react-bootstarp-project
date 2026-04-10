import React from 'react'
import { Container } from 'react-bootstrap'
import logo from "../assets/citlogo.png"
import sescard from "../assets/sescard.png"
import { IoIosArrowRoundForward } from 'react-icons/io'

const Chosesession = () => {
  return (
    <section id='chose'>
        <Container>
                <div className="">
                    <div className="choseh2p">
                        <h2>Choose Your <span>Sessions For Free</span></h2>
                        <p>Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis.</p>
                    </div>
                    <div className="row row-cols-1 row-cols-sm-1 row-cols-md-1 row-cols-lg-2 row-cols-xl-4">

                        <div className="col">
                            <div className="chosecard1">
                                <img src={sescard} alt="card" />
                                <h4>Talk to a Mentor for Career Guidance</h4>
                                <div className="chcardbot">
                                    <div className="">
                                        <img src={logo} alt="logo" />
                                    </div>
                                    <div className="">
                                         <button className=''>Book For Free <i><IoIosArrowRoundForward /></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="chosecard1">
                                <img src={sescard} alt="card" />
                                <h4>Talk to a Mentor for Career Guidance</h4>
                                <div className="chcardbot">
                                    <div className="">
                                        <img src={logo} alt="logo" />
                                    </div>
                                    <div className="">
                                         <button className=''>Book For Free <i><IoIosArrowRoundForward /></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="chosecard1">
                                <img src={sescard} alt="card" />
                                <h4>Talk to a Mentor for Career Guidance</h4>
                                <div className="chcardbot">
                                    <div className="">
                                        <img src={logo} alt="logo" />
                                    </div>
                                    <div className="">
                                         <button className=''>Book For Free <i><IoIosArrowRoundForward /></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col">
                            <div className="chosecard1">
                                <img src={sescard} alt="card" />
                                <h4>Talk to a Mentor for Career Guidance</h4>
                                <div className="chcardbot">
                                    <div className="">
                                        <img src={logo} alt="logo" />
                                    </div>
                                    <div className="">
                                         <button className=''>Book For Free <i><IoIosArrowRoundForward /></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>



                    </div>
                </div>
        </Container>
    </section>
  )
}

export default Chosesession