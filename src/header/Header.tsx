import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <>
      <header>
        <div className="container">
          <div className="section1">
            <h1>SIMPLE</h1>
            <nav className="menu">
              <ul>
                <li>
                  <a href="">HOME</a>
                </li>
                <li>
                  <a href="">FEATURES</a>
                </li>
                <li>
                  <a href="">PRICING</a>
                </li>
                <li>
                  <a href="">DOWNLOAD</a>
                </li>
                <li>
                  <a href="">CONTACT</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
