import React, { useEffect, useState } from "react";
import Home from "./Component/Home/home"
import {UserContext} from "./Component/react hook/UserContext"

function App() {
  const [count, setCount] = useState(0)
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  },[])

  return (
    <>
    <div>
      <button onClick={() => setCount(count + 1)}> + </button>
      <p>Count:{count}</p>
    </div>

    <div>
      <h2>User List</h2>

      {users.map((user)=>(
        <p key={user.id}>{user.name}</p>
      ))}
    </div>

    <UserContext.Provider value={"Shreya"}>
      <Home />
    </UserContext.Provider>
    </>
  );
}
export default App;