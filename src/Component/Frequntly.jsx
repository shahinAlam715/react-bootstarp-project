import React from 'react'
import { Accordion, Container } from 'react-bootstrap'
import accordian1 from "../assets/accordian1.png"
import accordian2 from "../assets/accordian2.png"

const Frequntly = () => {
  return (
    <>
        <section id='frequntly'>
            <Container>

                <div className="frequntlyh2p">
                    <h2>Frequently Asked <span>Questions</span></h2>
                    <p>Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis.</p>
                </div>
                <div className="row">
                    <div className="col-2 ">
                        <div className="acimg1">
                            <img src={accordian2} alt="ac1" />
                        </div>
                    </div>
                    <div className="col-8">
                    <Accordion defaultActiveKey="0">
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>Title wil be here for the frequently asked question</Accordion.Header>
                        <Accordion.Body>
                        Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis.
                        </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="1">
                        <Accordion.Header>Title wil be here for the frequently asked question</Accordion.Header>
                        <Accordion.Body>
                        Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis.
                        </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="2">
                        <Accordion.Header>Title wil be here for the frequently asked question</Accordion.Header>
                        <Accordion.Body>
                        Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis.
                        </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="3">
                        <Accordion.Header>Title wil be here for the frequently asked question</Accordion.Header>
                        <Accordion.Body>
                        Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis.
                        </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="4">
                        <Accordion.Header>Title wil be here for the frequently asked question</Accordion.Header>
                        <Accordion.Body>
                        Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis.
                        </Accordion.Body>
                    </Accordion.Item>

                    </Accordion>
                    </div>
                    <div className="col-2">
                        <div className="acimg2">
                            <img src={accordian1} alt="ac2" />
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    </>
  )
}

export default Frequntly