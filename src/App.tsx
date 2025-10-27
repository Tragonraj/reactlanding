import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./header/Header.tsx";
import Section2 from "./section2/Section2.tsx";
import Section3 from "./section3/Section3.tsx";
import Section4 from "./section4/Section4.tsx";
import Section5 from "./section5/Section5.tsx";
import Section6 from "./section6/Section6.tsx";
import Section7 from "./section7/Section7.tsx";
import Section8 from "./section8/Section8.tsx";
import Footer from "./footer/Footer.tsx";

function App() {
  return (
    <>
      <body>
        <Header />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section5 />
        <Section6 />
        <Section7 />
        <Section8 />
        <Footer />
      </body>
    </>
  );
}

export default App;
