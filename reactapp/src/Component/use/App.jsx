import { use } from "react";

function fetchUsers() {
  return fetch(
    "https://jsonplaceholder.typicode.com/users"
  ).then((res) => res.json());
}

const usersPromise = fetchUsers();

function Users() {
  const users = use(usersPromise);

  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>
          {user.name}
        </p>
      ))}
    </div>
  );
}

export default Users;