import React from "react";
import ErrorBoundary from "./Component/Error Boundary/ErrorBoundary";
import BuggyComponent from "./Component/Error Boundary/Buggy";

function App() {
  return (
    <ErrorBoundary>
      <BuggyComponent />
    </ErrorBoundary>
  );
}

export default App;