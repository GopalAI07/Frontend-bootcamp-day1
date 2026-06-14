console.log("First");

setTimeout(() => {
  console.log("Second (after 2 seconds)");
}, 2000);

console.log("Third");

async function fetchData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await response.json();
  return data;
}
const data=fetchData()
console.log(data)

async function getUser() {
  try {
    const response = await fetch("https://api.example.com/user");
    const user = await response.json();
    console.log(user);
  } catch (error) {
    console.error("Failed to fetch user:", error);
  }
}
const getdata=getUser()
console.log(getdata)

async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.error("Error:", error);
  }
}

getUsers();

async function createUser(userData) {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const result = await response.json();
    console.log("User created:", result);
  } catch (error) {
    console.error("Error:", error);
  }
}

createUser({
  name: "John Doe",
  email: "john@example.com",
});

const form = document.getElementById("contactForm");
const status = document.getElementById("status");

form.addEventListener("submit", async function (event) {
  event.preventDefault(); 
  
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim('')
  if (!name || !email || !message) {
    status.textContent = "All fields are required";
    return;
  }

  
  status.textContent = "Sending...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, message }),
    });

    if (!response.ok) {
      throw new Error("Failed to submit");
    }

    const result = await response.json();

  
    status.textContent = "Message sent successfully!";
    form.reset();
  } catch (error) {
    status.textContent = "Failed to send message. Try again.";
    console.error("Error:", error);
  }
});