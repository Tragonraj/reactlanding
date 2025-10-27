import React from "react";
import "./Section5.css";

const Section5 = () => {
  return (
    <>
      <section className="section_5">
        <div className="container">
          <div className="section5">
            <div className="s5_left">
              <img src="/image/desktop.jpeg" alt="" />
            </div>

            <div className="s5_right">
              <h2>MORE OF YOUR SOFTWARE</h2>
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
          </div>
        </div>
      </section>
    </>
  );
};

export default Section5;
