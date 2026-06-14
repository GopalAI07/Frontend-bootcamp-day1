import React, { useContext } from "react";
import { UserContext } from "../react hook/UserContext";

function Home() {
  const user = useContext(UserContext);

  return <h2>Welcome {user}</h2>;
}

export default Home;