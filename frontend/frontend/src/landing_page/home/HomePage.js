import React from "react";
import Award from "./Award";
import Education from "./Education";
import Stats from "./Stats";
import Hero from "./Hero";
import Price from "./Price";
import OpenAccount from "../OpenAccount";
function HomePage() {
  return (
    <>
      <Hero />
      <Award />
      <Stats />
      <Price />
      <Education />
      <OpenAccount />
    </>
  );
}

export default HomePage;
