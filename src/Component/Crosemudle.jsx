import React from 'react'
import { Container } from 'react-bootstrap'
import cosbg from "../assets/cromudle.png"
import comologo1 from "../assets/comologo1.png"
import comologo2 from "../assets/comologo2.png"

const Crosemudle = () => {
  return (
    <>
        <section id='cosmudle'>
            <Container>
                <div className="">
                    <div className="cosh2p">
                        <h2>Here will be <span>Course Module</span></h2>
                        <p>Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis.</p>
                    </div>
                    <div className="row row-cols-1 row-cols-sm-1 row-cols-md-1 row-cols-lg-2 row-cols-xl-2">
                        <div className="col">
                            <div className="coscardhed">
                                <div className="coscard1">
                                   <div className="coscard1img">
                                    <img src={comologo1} alt="lo1" />
                                   </div>
                                   <div className="coscard1h3">
                                        <h3>Module title will be here</h3>
                                   </div>
                                </div>
                                <p>Lorem ipsum dolor sit amet consectetur. Est lectus eu turpis adipiscing sed mauris sapien. Lacus tempus nec sit nec facilisis velit. Et egestas arcu nibh in pulvinar sit. Ullamcorper turpis laoreet in ultricies at pretium ullamcorper aliquet lobortis. Facilisi felis eget cras in vitae. Semper ut nisl faucibus mattis est et. </p>
                            </div>
                        </div>
                        <div className="col">
                              <div className="coscardhed">
                                <div className="coscard1">
                                   <div className="coscard1img">
                                    <img src={comologo2} alt="lo2" />
                                   </div>
                                   <div className="coscard1h3">
                                        <h3>Module title will be here</h3>
                                   </div>
                                </div>
                                <p>Lorem ipsum dolor sit amet consectetur. Est lectus eu turpis adipiscing sed mauris sapien. Lacus tempus nec sit nec facilisis velit. Et egestas arcu nibh in pulvinar sit. Ullamcorper turpis laoreet in ultricies at pretium ullamcorper aliquet lobortis. Facilisi felis eget cras in vitae. Semper ut nisl faucibus mattis est et. </p>
                            </div>
                        </div>
                    </div>
                    <div className="row row-cols-1 row-cols-sm-1 row-cols-md-1 row-cols-lg-2 row-cols-xl-2">
                        <div className="col">
                            <div className="coscardhed">
                                <div className="coscard1">
                                   <div className="coscard1img">
                                    <img src={comologo1} alt="lo1" />
                                   </div>
                                   <div className="coscard1h3">
                                        <h3>Module title will be here</h3>
                                   </div>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                             <div className="coscardhed">
                                <div className="coscard1">
                                   <div className="coscard1img">
                                    <img src={comologo2} alt="lo2" />
                                   </div>
                                   <div className="coscard1h3">
                                        <h3>Module title will be here</h3>
                                   </div>
                                </div>
                            </div>
                        </div>
                         <div className="col">
                            <div className="coscardhed">
                                <div className="coscard1">
                                   <div className="coscard1img">
                                    <img src={comologo1} alt="lo1" />
                                   </div>
                                   <div className="coscard1h3">
                                        <h3>Module title will be here</h3>
                                   </div>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                             <div className="coscardhed">
                                <div className="coscard1">
                                   <div className="coscard1img">
                                    <img src={comologo2} alt="lo2" />
                                   </div>
                                   <div className="coscard1h3">
                                        <h3>Module title will be here</h3>
                                   </div>
                                </div>
                            </div>
                        </div>

                         <div className="col">
                            <div className="coscardhed">
                                <div className="coscard1">
                                   <div className="coscard1img">
                                    <img src={comologo1} alt="lo1" />
                                   </div>
                                   <div className="coscard1h3">
                                        <h3>Module title will be here</h3>
                                   </div>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                             <div className="coscardhed">
                                <div className="coscard1">
                                   <div className="coscard1img">
                                    <img src={comologo2} alt="lo2" />
                                   </div>
                                   <div className="coscard1h3">
                                        <h3>Module title will be here</h3>
                                   </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="cosmoldbtn">
                    <button>Load More</button>
                </div>
            </Container>
        </section>
    </>
  )
}

export default Crosemudle