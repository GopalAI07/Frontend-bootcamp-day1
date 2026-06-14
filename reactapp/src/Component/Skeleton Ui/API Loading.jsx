import { useEffect, useState } from "react"
import Skeleton from "@mui/material/Skeleton"

function App() {
    const [users, setUsers] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {
        fetch(
            "https://jsonplaceholder.typicode.com/users"
        )
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
                setLoading(false);
            })
    },[])

        if (loading) {
            return (
                <div>
                    <Skeleton
                        variant="text"
                        width={200}
                        height={40}
                    />

                    <Skeleton
                        variant="rectangular"
                        width={300}
                        height={100}
                    />
                </div>
            )
        }

        return (
            <div>
                {users.map((user) => (
                    <h3 key={user.id}>
                        {user.name}
                    </h3>
                ))}
                
            </div>)
}


export default App;

