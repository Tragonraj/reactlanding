import React from "react";
import "./Section6.css";

const Section6 = () => {
  return (
    <>
      <section className="section_6">
        <div className="container">
          <div className="section6">
            <h2>OUR PRICING</h2>

            <div className="pricearea">
              <div className="pricecard">
                <div className="pcardtop">
                  <h5>STANDARD</h5>
                  <h5>$4</h5>
                  <p>monthly</p>
                </div>

                <div className="pcardbottom">
                  <p>6 GB SPACE</p>
                  <p>600 BG BANDWIDTH</p>
                  <p>60 MORE THEMES</p>
                  <p>LIFETIME SUPPORT</p>
                  <a href="">SIGN UP</a>
                </div>
              </div>

              <div className="pricecard">
                <div className="pcardtop">
                  <h5>PREMIUM</h5>
                  <h5>$10</h5>
                  <p>monthly</p>
                </div>

                <div className="pcardbottom">
                  <p>15 GB SPACE</p>
                  <p>1500 BG BANDWIDTH</p>
                  <p>150 MORE THEMES</p>
                  <p>LIFETIME SUPPORT</p>
                  <a href="">SIGN UP</a>
                </div>
              </div>

              <div className="pricecard">
                <div className="pcardtop">
                  <h5>PROFESSIONAL</h5>
                  <h5>$80</h5>
                  <p>monthly</p>
                </div>

                <div className="pcardbottom">
                  <p>35 GB SPACE</p>
                  <p>3500 BG BANDWIDTH</p>
                  <p>350 MORE THEMES</p>
                  <p>LIFETIME SUPPORT</p>
                  <a href="">SIGN UP</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Section6;
