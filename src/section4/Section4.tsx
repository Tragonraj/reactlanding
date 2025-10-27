import React from "react";
import "./Section4.css";

const Section4 = () => {
  return (
    <>
      <section className="section_4">
        <div className="container">
          <div className="section4">
            <div className="s4_left">
              <h2>OUR SOFTWARE FEATURES</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos
                explicabo saepe ratione, alias quo asperiores aliquam vel ab
                nostrum aspernatur eum temporibus
              </p>

              <div className="features">
                <div className="f1">
                  <a href="">
                    <i className="fa-regular fa-square"></i>
                  </a>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Soluta dolores vel praesentium.
                  </p>
                </div>

                <div className="f2">
                  <a href="">
                    <i className="fa-solid fa-code"></i>
                  </a>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  </p>
                </div>
              </div>
            </div>

            <div className="s4_right">
              <img src="/image/home-bg.jpg" alt="" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Section4;
