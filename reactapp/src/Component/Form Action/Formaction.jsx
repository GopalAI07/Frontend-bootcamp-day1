import React, { useState } from "react";

function App() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);

    await fetch("/login", {
      method: "POST",
    });

    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <button disabled={loading}>
        {loading ? "Loading..." : "Login"}
      </button>
    </form>
  );
}

export default App;