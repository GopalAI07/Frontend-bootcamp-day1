import React from "react"
import ReactDOM from "react-dom"

function Model(){
    return ReactDOM.createPortal(
        <div
         styel={{
            background: "black",
            color: "white",
            padding: "20px"
         }}
        >
            <h2>This the Portal Model</h2>
        </div>,
        document.getElementById("portal-root")
    )
}

export default Model;