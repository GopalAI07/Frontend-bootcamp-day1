import React, {
  Suspense,
  lazy,
} from "react";

const Dashboard = lazy(() =>
  import ("./Dashboard")
);

function App() {
  return (
    <div>
      <h1>React Application</h1>

      <Suspense
        fallback={
          <h2>Loading...</h2>
        }
      >
        <Dashboard />
      </Suspense>
    </div>
  );
}

export default App;