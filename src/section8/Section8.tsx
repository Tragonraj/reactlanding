import React from "react";
import "./Section8.css";

const Section8 = () => {
  return (
    <>
      <section className="section_8">
        <div className="container">
          <div className="section8">
            <div className="conleft">
              <h2>CONTACT US</h2>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eum
                nobis laboriosam accusantium aspernatur necessitatibus, deserunt
                earum cum doloribus eaque explicabo.
              </p>

              <div className="icon">
                <a href="">
                  <i className="fa-solid fa-location-dot"></i>
                </a>
                <p>123 State ST,Maine,United States</p>
              </div>

              <div className="icon">
                <a href="">
                  <i className="fa-solid fa-phone"></i>
                </a>
                <p>123-123-1234 or 123-321-3212</p>
              </div>

              <div className="icon">
                <a href="">
                  <i className="fa-regular fa-envelope"></i>
                </a>
                <p>mail@company.com</p>
              </div>
            </div>

            <div className="conright">
              <div className="nmail">
                <input type="text" placeholder="Name" />
                <input type="email" placeholder="Email" />
              </div>
              <div className="sub">
                <input type="text" placeholder="Subject" />
                <input type="text" placeholder="Message" />
                <a href="">SEND</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Section8;
