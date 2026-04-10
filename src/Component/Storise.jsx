import React from 'react'
import storise1 from "../assets/storise1.png"
import storise2 from "../assets/storise2.png"

const Storise = () => {
  return (
    <>
    <section id='storise'>
        <div className="">
            <div className="storiseh2p">
                <h2>Our Students <span>Shared their Stories</span></h2>
                <p>Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis.</p>
            </div>
            <div className="row row-cols-1 row-cols-sm-1 row-cols-md-1 row-cols-lg-1 row-cols-xl-3">
                <div className="col">
                       <div className="stocard1 row">
                        <div className="stocard1img col">
                            <img src={storise1} alt="profile" />
                        </div>
                        <div className="stocard1imgp col">
                            <img src={storise2} alt="rating" />
                            <p>Lorem ipsum dolor sit amet consectetur. Lectus et lobortis ultricies eget amet faucibus diam. Dictum pharetra nisi donec neque ut mauris nulla eros. Lorem ipsum dolor sit amet consectetur. nisi donec neque ut mauris nulla eros.</p>
                            <h3>Mahamud Azim</h3>
                            <h5>Batch - DMT 2507</h5>
                        </div>
                        </div>
                </div>
                <div className="col">
                      <div className="stocard1 row">
                        <div className="stocard1img col">
                            <img src={storise1} alt="profile" />
                        </div>
                        <div className="stocard1imgp col">
                            <img src={storise2} alt="rating" />
                            <p>Lorem ipsum dolor sit amet consectetur. Lectus et lobortis ultricies eget amet faucibus diam. Dictum pharetra nisi donec neque ut mauris nulla eros. Lorem ipsum dolor sit amet consectetur. nisi donec neque ut mauris nulla eros.</p>
                            <h3>Mahamud Azim</h3>
                            <h5>Batch - DMT 2507</h5>
                        </div>
                    </div>
                </div>
                <div className="col">
                        <div className="stocard1 row">
                        <div className="stocard1img col">
                            <img src={storise1} alt="profile" />
                        </div>
                        <div className="stocard1imgp col">
                            <img src={storise2} alt="rating" />
                            <p>Lorem ipsum dolor sit amet consectetur. Lectus et lobortis ultricies eget amet faucibus diam. Dictum pharetra nisi donec neque ut mauris nulla eros. Lorem ipsum dolor sit amet consectetur. nisi donec neque ut mauris nulla eros.</p>
                            <h3>Mahamud Azim</h3>
                            <h5>Batch - DMT 2507</h5>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default Storise