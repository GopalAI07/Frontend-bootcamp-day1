import  "./button.css"
import "./App.css"

function Starting() {
  const name = "John";
  const age = 25;
  return (
    <>
      <button onClick={() => alert("butthon clicked")}>click</button>

      <div>
        <h1 className="title">Hello, {name}!</h1>
        <p style={{ color: "red", fontSize: "24px" }}> You are {age} years old</p>
        <p>Next year: {age + 1}</p>
      </div></>
  )
}

function Greeting(props) {
  const hour = new Date().getHours()
  const greet = hour < 12 ? `Good Morning ,${props.name}` : `Good Evening ,${props.name}`

  return <h1>{greet}!</h1>
}

function Conditional() {
  const number = 20
  return (<>
    <p>Number:{number}</p>
    <p>{number >= 100 ? "number is equal to 100" : " number is not equal to hundred"}</p>
  </>)
}

function Usercard({ name, age, phone_number }) {
  return (
    <>
      <h2>Name={name}</h2>
      <p>age={age}</p>
      <p>phone number={phone_number}</p>
    </>
  )

}


function Userlist({ users }) {
  return (
    <>
      <h2>USERS</h2>
      {
        users.map((user) => {
          return (
            <div key={user.id} className="user-card">
              <h3>Username: {user.name}</h3>
              <h3>E-mail: {user.email}</h3>
            </div>
          )
        })
      }
    </>
  )
}

function InlineStyling() {
  const buttonsyle = {
    backgroundColor: "green",
    color: "white",
    padding: "10px 20px",
    border: "2px solid red",
    borderRadius: "5px",
    cursor: "pointer",
  }
  return <button style={buttonsyle}>click</button>
}
function Button({ children }) {
  return <button className="button">{children}</button>;
}
function StartApp(){
  const users = [
    { id: 1, name: "John", email: "john@example.com" },
    { id: 2, name: "Jane", email: "jane@example.com" },
    { id: 3, name: "Bob", email: "bob@example.com" },
  ]
    return(<>
     <Greeting name="john" />
      <Starting />
      <Conditional />
      <Usercard name="Raj Sharma" age={53} phone_number={8349344987} />
      <Userlist users={users} />
      <InlineStyling />
      <Button children="karun" />
      </>
    )
}
export default StartApp