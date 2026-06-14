import React, { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    console.log("Component Re-rendered");

    return (
        <div>
            <h2>{count}</h2>

            <button
                onClick={() =>
                    setCount(count + 1)
                }
            >
                +
            </button>
            <button onClick={() => setCount(0)}>Reset</button>
            <button
                onClick={() => (
                    (count > 0) ?
                        setCount(count - 1) : setCount(0))
                }>
                -
            </button>
        </div>
    );
}

export default Counter;