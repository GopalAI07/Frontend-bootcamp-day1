async function loginAction(formData) {
  "use server";

  alert(`Username is ${formData.get("username")}`);
}

function App() {
  return (
    <form action={loginAction}>
      <input
        type="text"
        name="username"
        placeholder="Enter Username"
      />

      <button type="submit">
        Submit
      </button>
    </form>
  );
}

export default App;