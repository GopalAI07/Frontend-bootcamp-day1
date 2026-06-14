import React , { useRef } from "react"

function Form(){
    const nameRef= useRef()

    const handlesubmit=(e)=>{
       e.preventDefault();

       alert(nameRef.current.value)
       nameRef.current.value=""

    }

    return(
        <form onSubmit={handlesubmit}>
      <input
        type="text"
        ref={nameRef}
        placeholder="Enter Name"
        id="name-input"
      />

      <button type="submit">
        Submit
      </button>
    </form>
    )
}

function App(){
    return (
        <>
        <Form/>
        </>
    )
}
 export default App;