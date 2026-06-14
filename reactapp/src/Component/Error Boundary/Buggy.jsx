import React from "react";

function BuggyComponent() {
  throw new Error("Test error!");
  return <h1>Hello</h1>;
}

export default BuggyComponent;