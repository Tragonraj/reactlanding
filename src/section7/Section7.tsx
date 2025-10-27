import React from "react";
import "./Section7.css";

const Section7 = () => {
  return (
    <>
      {" "}
      <section className="section_7">
        <div className="container">
          <div className="section7">
            <div className="downleft">
              <h2>DOWNLOAD NOW</h2>
              <p>Download this theme from GitHub or Fork this Repo</p>
              <a href="">
                <i className="fa-solid fa-download"></i> DOWNLOAD
              </a>
            </div>

            <div className="downright">
              <img src="image/software.jpeg" alt="" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Section7;
