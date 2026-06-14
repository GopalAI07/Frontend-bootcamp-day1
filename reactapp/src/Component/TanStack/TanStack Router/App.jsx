import router from "./router";


function App() {
  return (
      <div>
      <button
        onClick={() =>
          router.navigate({
            to: "/Home",
          })
        }
      >
        Home
      </button>

      <button
        onClick={() =>
          router.navigate({
            to: "/About",
          })
        }
      >
        About
      </button>
    </div>
  );
}

export default App;