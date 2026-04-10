import React from 'react'
import { Container } from 'react-bootstrap'
import pvideo from "../assets/promotion.mp4"
import facebok from "../assets/facebok.png"
import google from "../assets/google.png"
import love from "../assets/love.png"
import seo from "../assets/seo.png"
import marketing from "../assets/marketing.png"
import like from "../assets/like.png"
import round from "../assets/round.png"

const Promotionvideo = () => {
  return (
    <>
        <section id='promotionid'>
            <div className="">
                <div className="pround">
                    <img src={round} alt="round" />
                    <div className="face">
                        <img src={facebok} alt="facebok" />
                    </div>
                     <div className="goo">
                        <img src={google} alt="google" />
                    </div>
                     <div className="lov">
                        <img src={love} alt="love" />
                    </div>
                     <div className="seo">
                        <img src={seo} alt="seo" />
                    </div>
                     <div className="mar">
                        <img src={marketing} alt="marketing" />
                    </div>
                     <div className="lik">
                        <img src={like} alt="like" />
                    </div>
                </div>
            </div>
            <Container>
                <div className="conhed">
                    <div className="proh2h4">
                        <h2>here will be <span>Promotion Video</span></h2>
                        <h4>Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis.</h4>
                    </div>
                    <div className="pvid">
                        <video controls>
                            <source src={pvideo}/>
                        </video>
                    </div>
                    <div className="probot">
                        <div className="pboth3p">
                            <h3>Some text will be here</h3>
                            <p>Lorem ipsum dolor sit amet consectetur. Lectus et lobortis ultricies eget amet faucibus diam. Dictum pharetra nisi donec neque ut mauris nulla eros.</p>
                        </div>
                        <div className="pboth3p">
                            <h3>Some text will be here</h3>
                            <p>Lorem ipsum dolor sit amet consectetur. Lectus et lobortis ultricies eget amet faucibus diam. Dictum pharetra nisi donec neque ut mauris nulla eros.</p>
                        </div>
                        <div className="pboth3p">
                            <h3>Some text will be here</h3>
                            <p>Lorem ipsum dolor sit amet consectetur. Lectus et lobortis ultricies eget amet faucibus diam. Dictum pharetra nisi donec neque ut mauris nulla eros.</p>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    </>
  )
}

export default Promotionvideo