import React from 'react'
import { Container } from 'react-bootstrap'
import road from "../assets/road.png"

const Roadmap = () => {
  return (
    <section id='roadmap'>
        <Container>
            <div className="">
                <div className="roadh2p">
                    <h2>An exciting <span>journey roadmap</span></h2>
                    <p>Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis.</p>
                </div>
                <div className="row row-cols-1 row-cols-sm-1 row-cols-md-1 row-cols-lg-2 row-cols-xl-3">
                    <div className="col">
                        <div className="road1">
                            <img src={road} alt="road" />
                            <h3>Journey Title will be here</h3>
                            <p>Lorem ipsum dolor sit amet consectetur. Lectus et lobortis ultricies eget amet faucibus diam. Dictum pharetra nisi donec neque ut mauris nulla eros.</p>
                        </div>
                    </div>
                    <div className="col">
                        <div className="road1">
                            <img src={road} alt="road" />
                            <h3>Journey Title will be here</h3>
                            <p>Lorem ipsum dolor sit amet consectetur. Lectus et lobortis ultricies eget amet faucibus diam. Dictum pharetra nisi donec neque ut mauris nulla eros.</p>
                        </div>
                    </div>
                    <div className="col">
                        <div className="road1">
                            <img src={road} alt="road" />
                            <h3>Journey Title will be here</h3>
                            <p>Lorem ipsum dolor sit amet consectetur. Lectus et lobortis ultricies eget amet faucibus diam. Dictum pharetra nisi donec neque ut mauris nulla eros.</p>
                        </div>
                    </div>
                </div>
                 <div className="row row-cols-1 row-cols-sm-1 row-cols-md-1 row-cols-lg-2 row-cols-xl-2">
                    <div className="col">
                        <div className="road2">
                            <img src={road} alt="road" />
                            <h3>Journey Title will be here</h3>
                            <p>Lorem ipsum dolor sit amet consectetur. Lectus et lobortis ultricies eget amet faucibus diam. Dictum pharetra nisi donec neque ut mauris nulla eros.</p>
                        </div>
                    </div>
                    <div className="col">
                        <div className="road2">
                            <img src={road} alt="road" />
                            <h3>Journey Title will be here</h3>
                            <p>Lorem ipsum dolor sit amet consectetur. Lectus et lobortis ultricies eget amet faucibus diam. Dictum pharetra nisi donec neque ut mauris nulla eros.</p>
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    </section>
  )
}

export default Roadmap