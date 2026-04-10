import React from 'react'
import { Container } from 'react-bootstrap'
import { CiMail, CiUser } from 'react-icons/ci'
import { FaPhone, FaPhoneAlt, FaPhoneVolume, FaUserFriends } from 'react-icons/fa'
import { FaPhoneFlip } from 'react-icons/fa6'
import { GiFire } from 'react-icons/gi'
import { IoIosArrowRoundForward, IoMdBook } from 'react-icons/io'
import { LuArrowDownToLine } from 'react-icons/lu'
import { MdConnectedTv } from 'react-icons/md'
import { PiGraduationCap } from 'react-icons/pi'

const Dbanner = () => {

   

  return (
    <>
    <section id='dban'>
        <Container>
            <div className="row row-cols-sm-1 row-cols-md-1 row-cols-lg-1 row-cols-xl-2">
                <div className="col">
                    <div className="lefban">
                    
                    <div className="dih5">
                        <i><GiFire /></i>
                        <h5>Some overline text will be here with excitement</h5>
                    </div>
                    <h2 className='dtitle'>Title will be here <span>Digital Marketing</span></h2>
                    <div className="titbotbtn">
                        <button>CTA Label<i><MdConnectedTv /></i></button>
                        <button>CTA Label<i><FaUserFriends /></i></button>
                        <button>CTA Label <i><PiGraduationCap /></i></button>
                    </div>
                    <p className='dbanpara'>Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis. Diam diam tellus ultricies. Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. </p>
                    <div className="botbtn">
                        <button className='botbtn1'>Apply Now 40% Discount <i><PiGraduationCap /></i></button>
                        <button className='botbtn2'>Download Curriculum <i><LuArrowDownToLine /></i></button>
                    </div>

                    </div>
                </div>
                <div className="col">
                    <div className="dbanri">
                        <h2>Book Now</h2>
                        <h4>Start building your professional career for free</h4>
                        <form action="">
                            <div className="dinput1">
                            <h3>Your Name</h3>
                            <input type="text"  placeholder='Enter Here'/>
                            <i><CiUser /></i>
                            </div>
                            <h3>Phone Number</h3>
                             <div className="dinput2">
                            <input type="number"  placeholder='Enter Here'/>
                            <i><FaPhoneAlt  /></i>
                            </div>
                             <div className="dinput3">
                            <h3>Email Address (Optional)</h3>
                            <input type="text"  placeholder='Enter Here'/>
                            <i><CiMail /></i>
                            </div>
                             <div className="optioni">
                            <h3>Choose Your Session</h3>
                                <select name="" id="" className='doption'>
                                    <option value="">Web Development</option>
                                     <option value="">Digital Merketing</option>
                                      <option value="">Graphics Dising</option>
                                </select>
                            <i><IoMdBook /></i>
                            </div>
                        </form>
                        <button className='rightbotbtn'>CTA Label Here <i><IoIosArrowRoundForward /></i></button>
                        <h5 className='driboth5'>Lorem ipsum dolor sit amet consectetur.</h5>
                    </div>
                </div>
            </div>
        </Container>
    </section>
    </>
  )
}

export default Dbanner