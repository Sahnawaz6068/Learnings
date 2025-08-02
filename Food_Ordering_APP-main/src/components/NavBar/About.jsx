import React from "react";
import AboutUser from "../AboutUser";
import AboutClass from "../AboutClass";

function About() {
  return (
    <div>
      <h1 className="text-4xl pl-2">About</h1>
      <h2 className="text-2xl pl-2">Team Member</h2>
      <AboutUser name={"sahnawaz fn"} />
      {/* <AboutClass name={"Zeeshan class"} />
      <AboutClass name={"Ajad class"} /> */}
    </div>
  );
}

export default About;